#!/usr/bin/env python3
"""
Reconstrucao analitica de conta de cartao de credito.

Segrega consumo, tributo e encargo; neutraliza refinanciamento; apura valor
incontroverso e controvertido; extrai a taxa implicita do parcelamento; e roda
a prova real contra o saldo efetivamente cobrado.

Uso:
    python3 reconstruir_conta.py caso.json
    python3 reconstruir_conta.py --autoteste

Se o JSON tiver a chave "recalculo", o script tambem roda o recalculo revisado
pelo metodo EVO (Aguiais e Nascimento, IBCAPPA, 2022) e o confronta com o
metodo tradicional. "recalculo.regime" escolhe o regime:
    "composto" (padrao) — credor do SFN: taxa media, cap. 3 do livro;
    "simples"           — credor fora do SFN: juros simples, cap. 4 do livro.

Toda aritmetica em Decimal. Nenhum valor deste script pode ser reproduzido a
mao no parecer: copie da saida.
"""

import json
import sys
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")

# natureza -> destino na apuracao
NATUREZAS = {
    "compra":               "consumo",
    "saque":                "consumo",
    "estorno":              "consumo",      # valor negativo reduz consumo
    "ajuste":               "consumo",      # creditos de arredondamento
    "iof_compra":           "tributo",
    "iof_financiamento":    "tributo",
    "pagamento":            "pagamento",
    "juros_remuneratorios": "controvertido",
    "juros_mora":           "controvertido",
    "multa":                "controvertido",
    "tarifa":               "controvertido",
    "seguro":               "controvertido",
    "credito_encargo":      "controvertido",  # negativo, reduz encargo
    "parcela_refin":        "neutralizado",
}


def D(v):
    return Decimal(str(v))


def q(v):
    return v.quantize(CENT, rounding=ROUND_HALF_UP)


def brl(v):
    s = f"{abs(q(v)):,.2f}".replace(",", "_").replace(".", ",").replace("_", ".")
    return f"-R$ {s}" if v < 0 else f"R$ {s}"


def taxa_implicita(pv, pmt, n):
    """Taxa mensal do Sistema Frances (Price) por biseccao. Retorna float."""
    pv, pmt, n = float(pv), float(pmt), int(n)
    if pmt * n <= pv:
        return 0.0
    lo, hi = 1e-12, 5.0
    for _ in range(400):
        mid = (lo + hi) / 2
        valor = pmt * (1 - (1 + mid) ** -n) / mid
        if valor > pv:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def apurar(caso):
    faturas = caso["faturas"]
    por_natureza = {}
    consumo = tributo = pago = controvertido = neutralizado = Decimal("0")
    linhas = []

    for f in faturas:
        c = t = p = ctr = neu = Decimal("0")
        for l in f["lancamentos"]:
            nat = l["natureza"]
            if nat not in NATUREZAS:
                raise ValueError(f"natureza desconhecida: {nat!r}")
            v = D(l["valor"])
            por_natureza[nat] = por_natureza.get(nat, Decimal("0")) + v
            destino = NATUREZAS[nat]
            if destino == "consumo":
                c += v
            elif destino == "tributo":
                t += v
            elif destino == "pagamento":
                p += v
            elif destino == "controvertido":
                ctr += v
            else:
                neu += v
        consumo += c; tributo += t; pago += p
        controvertido += ctr; neutralizado += neu
        linhas.append({
            "periodo": f["periodo"], "consumo": c, "tributo": t, "pago": p,
            "controvertido": ctr, "neutralizado": neu,
            "total_cobrado": D(f.get("total_cobrado", 0)),
            "saldo": c + t - p,
        })

    futuras = sum((D(x["valor"]) for x in caso.get("parcelas_futuras", [])), Decimal("0"))

    # --- refinanciamentos: juros embutidos nas parcelas, sem rubrica propria
    refins = []
    juros_embutidos = Decimal("0")
    principal_nao_refaturado = Decimal("0")
    periodos = {f["periodo"] for f in faturas}
    for r in caso.get("refinanciamentos", []):
        pv, pmt = D(r["principal_creditado"]), D(r["valor_parcela"])
        n, faturadas = int(r["n_parcelas"]), int(r["parcelas_faturadas"])
        i = taxa_implicita(pv, pmt, n)
        je = q(pmt * n - pv)
        juros_embutidos += je
        # o credito do parcelamento so entra na prova real se a fatura da
        # primeira parcela estiver entre as analisadas; se a ultima fatura
        # analisada e a propria fatura parcelada, o saldo ainda nao saiu dela
        if r["periodo"] in periodos:
            principal_nao_refaturado += q(pv - pmt * faturadas)
        refins.append({
            "periodo": r["periodo"], "pv": pv, "pmt": pmt, "n": n,
            "faturadas": faturadas, "taxa_mes": i,
            "taxa_ano": (1 + i) ** 12 - 1,
            "total": q(pmt * n), "juros_embutidos": je,
        })

    incontroverso = q(consumo + tributo + futuras - pago)
    controvertido_total = q(controvertido + juros_embutidos)
    iof_financ = por_natureza.get("iof_financiamento", Decimal("0"))
    encargos_lancados = q(controvertido + iof_financ)
    consumo_nao_pago = q(consumo + tributo - pago)

    # --- prova real
    cobrado = D(caso["faturas"][-1].get("total_cobrado", 0))
    reconstruido = q(consumo_nao_pago + controvertido - principal_nao_refaturado)
    return {
        "linhas": linhas, "por_natureza": por_natureza, "refins": refins,
        "consumo": q(consumo), "tributo": q(tributo), "pago": q(pago),
        "futuras": q(futuras), "controvertido_lancado": q(controvertido),
        "juros_embutidos": q(juros_embutidos), "neutralizado": q(neutralizado),
        "incontroverso": incontroverso, "controvertido_total": controvertido_total,
        "encargos_lancados": encargos_lancados, "consumo_nao_pago": consumo_nao_pago,
        "iof_financiamento": q(iof_financ),
        "principal_nao_refaturado": q(principal_nao_refaturado),
        "cobrado": q(cobrado), "reconstruido": reconstruido,
        "residuo": q(reconstruido - cobrado),
        "acrescimo_periodo": q(cobrado - consumo_nao_pago),
    }


def relatorio(r):
    L = []
    a = L.append
    a("=" * 68)
    a("RECONSTRUCAO ANALITICA — CARTAO DE CREDITO")
    a("=" * 68)
    a("")
    a(f"{'PERIODO':<12}{'CONSUMO':>13}{'PAGO':>13}{'ENCARGO':>13}{'NEUTRALIZ':>15}")
    for l in r["linhas"]:
        a(f"{l['periodo']:<12}{brl(l['consumo'] + l['tributo']):>13}"
          f"{brl(l['pago']):>13}{brl(l['controvertido']):>13}{brl(l['neutralizado']):>15}")
    a("")
    a("--- VALOR INCONTROVERSO " + "-" * 44)
    a(f"  consumo identificado ................. {brl(r['consumo']):>16}")
    a(f"  (+) parcelas futuras ................. {brl(r['futuras']):>16}")
    a(f"  (+) tributo devido (IOF) ............. {brl(r['tributo']):>16}")
    a(f"  (-) pagamentos ....................... {brl(r['pago']):>16}")
    a(f"  (=) INCONTROVERSO .................... {brl(r['incontroverso']):>16}")
    a("")
    a("--- DECOMPOSICAO DOS VALORES SEGREGADOS " + "-" * 28)
    for nat, v in sorted(r["por_natureza"].items(), key=lambda x: -abs(x[1])):
        if NATUREZAS[nat] in ("controvertido", "neutralizado") or nat == "iof_financiamento":
            a(f"  {nat:<24}{brl(v):>16}   [{NATUREZAS[nat]}]")
    a(f"  {'encargo lancado (c/ IOF)':<24}{brl(r['encargos_lancados']):>16}")
    a(f"  {'neutralizado (principal)':<24}{brl(r['neutralizado']):>16}")
    a("")
    if r["refins"]:
        a("--- REFINANCIAMENTO " + "-" * 48)
        for x in r["refins"]:
            a(f"  {x['periodo']}: PV {brl(x['pv'])} | PMT {brl(x['pmt'])} | n={x['n']} "
              f"({x['faturadas']} faturadas)")
            a(f"    taxa implicita ..... {x['taxa_mes']*100:.4f}% a.m.  "
              f"({x['taxa_ano']*100:.2f}% a.a.)")
            a(f"    juros embutidos .... {brl(x['juros_embutidos'])}")
        a("")
    a("--- CONTROVERTIDO " + "-" * 50)
    a(f"  encargos lancados em fatura .......... {brl(r['controvertido_lancado']):>16}")
    a(f"  (+) juros embutidos em refin ......... {brl(r['juros_embutidos']):>16}")
    a(f"  (=) CONTROVERTIDO TOTAL .............. {brl(r['controvertido_total']):>16}")
    a("")
    a("--- PROVA REAL " + "-" * 53)
    a(f"  consumo faturado e nao pago .......... {brl(r['consumo_nao_pago']):>16}")
    a(f"  (+) encargos lancados ................ {brl(r['controvertido_lancado']):>16}")
    a(f"  (-) principal refin nao refaturado ... {brl(r['principal_nao_refaturado']):>16}")
    a(f"  (=) reconstruido ..................... {brl(r['reconstruido']):>16}")
    a(f"  saldo cobrado pela instituicao ....... {brl(r['cobrado']):>16}")
    a(f"  RESIDUO .............................. {brl(r['residuo']):>16}")
    a("")
    if r["residuo"] == 0:
        a("  >> FECHA SEM RESIDUO. Prova real aprovada.")
    else:
        a("  >> NAO FECHA. Ha lancamento omitido, duplicado ou mal classificado.")
        a("  >> NAO PROSSIGA sem investigar ou sem registrar ressalva expressa.")
    a("")
    a(f"  acrescimo financeiro do periodo ...... {brl(r['acrescimo_periodo']):>16}")
    a("=" * 68)
    return "\n".join(L)


# --------------------------------------------------------------------------
# Recalculo revisado — metodo EVO (Aguiais e Nascimento, Pericia em Operacoes
# de Cartao de Credito, IBCAPPA, 2022)
#
# Premissa (cap. 3.5): reconstruir a divida "como deveria ter acontecido". Os
# encargos de cada ciclo sao recalculados e incorporados a fatura seguinte; os
# pagamentos sao compensados como ocorreram. A reducao de um mes reduz a base
# de todos os meses seguintes, inclusive o valor que depois foi parcelado.
#
# Dois regimes:
#   "composto" (Regime A, credor do SFN, cap. 3): taxa media do BACEN, encargos
#       incorporados ao saldo; parcelamento refeito pela Price a taxa media.
#   "simples"  (Regime B, credor fora do SFN, cap. 4): taxa legal; base de
#       calculo sem juros; parcelamento refeito pelo MQJS (SIMPLEX).
#
# CONVENCAO DE LANCAMENTO (vale para os dois regimes): cada linha de fatura e um
# ciclo. Nela entram as compras impressas naquela fatura, o pagamento feito
# CONTRA aquela fatura (com a data, mesmo que ele apareca impresso na fatura
# seguinte) e os encargos GERADOS pelo atraso daquela fatura (ainda que so
# aparecam impressos na fatura seguinte). "total_cobrado" e o total impresso.
#
# O metodo tradicional aplica a taxa revisada sobre a base que o banco usou e
# continua sendo apurado ao lado, para que o parecer demonstre a escolha.
# --------------------------------------------------------------------------
from datetime import date

ENCARGO_REMUNERATORIO = ("juros_remuneratorios", "credito_encargo")
EXPURGAVEIS = ("tarifa", "seguro")
TRINTA = Decimal("30")


def _data(s):
    return date.fromisoformat(s) if s else None


def price_pmt(pv, i, n):
    """Prestacao pela Tabela Price (juros compostos). Decimal, sem arredondar."""
    pv, i = D(pv), D(i)
    if n <= 0:
        raise ValueError("prazo do parcelamento precisa ser positivo")
    if i == 0:
        return pv / n
    return pv * i / (1 - (1 + i) ** (-n))


def mqjs_pmt(pv, i, n):
    """Prestacao a juros simples pelo MQJS/SIMPLEX (Pacheco), livro p. 230-231.

    PMT = PV x (1 + i.n) / [n + i.n.(n-1)/2]. A prestacao coincide com a de
    Gauss; a diferenca entre os metodos esta nos saldos intermediarios.
    """
    pv, i = D(pv), D(i)
    if n <= 0:
        raise ValueError("prazo do parcelamento precisa ser positivo")
    return pv * (1 + i * n) / (n + i * n * (n - 1) / 2)


def prova_mqjs(pv, i, n, pmt):
    """Prova real do livro (p. 232-233): cada parcela levada ao valor futuro a
    juros simples, somada, tem de igualar o montante simples do valor parcelado."""
    pv, i, pmt = D(pv), D(i), D(pmt)
    fv = sum(pmt * (1 + i * (n - k)) for k in range(1, n + 1))
    montante = pv * (1 + i * n)
    return q(fv), q(montante)


def _taxa_do_periodo(rec, periodo):
    por_periodo = rec.get("taxas_por_periodo") or {}
    if periodo in por_periodo:
        return D(por_periodo[periodo])
    if "taxa_revisada" not in rec:
        raise ValueError(
            f"sem taxa revisada para o periodo {periodo!r}: informe "
            "'taxa_revisada' ou a entrada correspondente em 'taxas_por_periodo'"
        )
    return D(rec["taxa_revisada"])


def _ler_fatura(f):
    """Separa os lancamentos de uma fatura pelo papel que tem no recalculo."""
    x = {"consumo": Decimal("0"), "expurgo": Decimal("0"), "rem": Decimal("0"),
         "mora": Decimal("0"), "multa": Decimal("0"), "pago": Decimal("0"),
         "pagamentos": [], "parcelas": [], "tem_mora": False, "tem_multa": False}
    for l in f["lancamentos"]:
        nat = l["natureza"]
        if nat not in NATUREZAS:
            raise ValueError(f"natureza desconhecida: {nat!r}")
        v = D(l["valor"])
        if nat == "pagamento":
            x["pago"] += v
            x["pagamentos"].append((v, _data(l.get("data"))))
        elif nat in ENCARGO_REMUNERATORIO:
            x["rem"] += v
        elif nat == "juros_mora":
            x["mora"] += v
            x["tem_mora"] = True
        elif nat == "multa":
            x["multa"] += v
            x["tem_multa"] = True
        elif nat == "parcela_refin":
            x["parcelas"].append((v, l.get("refin")))
        else:
            # compra, saque, estorno, ajuste, IOF, tarifa e seguro: o banco cobrou
            # e o valor integra a fatura. Tarifa ou seguro marcados com
            # "expurgar" saem da reconstrucao (livro, p. 142 e 214).
            x["consumo"] += v
            if nat in EXPURGAVEIS and l.get("expurgar"):
                x["expurgo"] += v
    return x


def _mapa_refins(caso, rec, faturas):
    """Indexa os parcelamentos pela fatura parcelada."""
    periodos = [f["periodo"] for f in faturas]
    mapa = {}
    for idx, r in enumerate(caso.get("refinanciamentos", [])):
        alvo = r.get("fatura_parcelada")
        if not alvo:
            if r["periodo"] in periodos and periodos.index(r["periodo"]) > 0:
                alvo = periodos[periodos.index(r["periodo"]) - 1]
            else:
                raise ValueError(
                    f"parcelamento {r['periodo']!r}: informe 'fatura_parcelada' "
                    "(o periodo da fatura cujo saldo foi parcelado)")
        rid = r.get("id", r["periodo"])
        mapa[alvo] = dict(r, _id=rid, _ordem=idx)
    return mapa


def _parcelar(r, total_rev, pago, regime, rec, taxa_ciclo):
    """Refaz o parcelamento sobre o saldo reconstruido. Devolve (pv_banco,
    pv_rev, pmt_banco, pmt_rev, info)."""
    pv_banco = D(r["principal_creditado"])
    pmt_banco = D(r["valor_parcela"])
    n = int(r["n_parcelas"])
    entrada = D(r.get("entrada", 0))
    base = r.get("base", "fatura_integral")
    if base == "fatura_integral":
        pv_rev = total_rev - pago          # Caso 05 e cap. 3.5: o saldo revisado
    elif base == "valor_do_banco":
        pv_rev = pv_banco                  # p. 142 e Caso 06: sem faturas anteriores
    else:
        raise ValueError(f"base de parcelamento desconhecida: {base!r}")
    n_rev = n - 1 if entrada > 0 else n    # parcela antecipada ja amortizada
    if regime == "composto":
        i = r.get("taxa_revisada", rec.get("taxa_parcelamento"))
        if i is None:
            raise ValueError(
                f"parcelamento {r['_id']!r}: informe 'taxa_revisada' no "
                "parcelamento ou 'taxa_parcelamento' no recalculo (taxa media "
                "da modalidade parcelado, serie do BACEN)")
        i = D(i)
        pmt_rev = q(price_pmt(pv_rev - entrada, i, n_rev))
        metodo = "Price a taxa media"
        prova = None
    else:
        i = D(r.get("taxa_revisada", taxa_ciclo))
        pmt_rev = q(mqjs_pmt(pv_rev - entrada, i, n_rev))
        metodo = "MQJS (juros simples)"
        prova = prova_mqjs(pv_rev - entrada, i, n_rev, pmt_rev)
    info = {"id": r["_id"], "pv_banco": q(pv_banco), "pv_rev": q(pv_rev),
            "entrada": q(entrada), "n": n, "n_rev": n_rev, "taxa": i,
            "pmt_banco": q(pmt_banco), "pmt_rev": pmt_rev, "metodo": metodo,
            "prova": prova, "base": base,
            "dif_parcela": q(pmt_banco - pmt_rev)}
    return pv_banco, pv_rev, pmt_banco, pmt_rev, info


def _parcelas_revisadas(x, parc_state, avisos, periodo):
    """Soma das parcelas do banco e das revisadas que aparecem nesta fatura."""
    banco = rev = Decimal("0")
    for v, rid in x["parcelas"]:
        banco += v
        if rid is None and len(parc_state) == 1:
            rid = next(iter(parc_state))
        st = parc_state.get(rid)
        if not st:
            rev += v
            avisos.append(f"{periodo}: parcela de {brl(v)} sem parcelamento "
                          "configurado; mantida pelo valor do banco")
            continue
        qtd = int((v / st["pmt_banco"]).to_integral_value(rounding=ROUND_HALF_UP))
        rev += st["pmt_rev"] * qtd
    return banco, rev


def recalcular(caso):
    """Recalculo revisado pelo metodo EVO. Le caso['recalculo']:

        regime              "composto" (padrao, credor do SFN) ou "simples"
                            (credor fora do SFN)
        taxa_revisada       taxa mensal unica, em forma unitaria (0.0204)
        taxas_por_periodo   {periodo: taxa}, quando a taxa varia mes a mes
        fonte_taxa          serie do BACEN e data da consulta — vai ao parecer
        base_taxa           rotulo da taxa: "taxa_media", "taxa_legal_selic",
                            "um_por_cento" ou texto livre com o fundamento
        dias_por_periodo    {periodo: dias}, quando nao ha datas de vencimento
        descaracterizar_mora  bool (Tema 28/STJ); se True, mora e multa caem
        mora_mes            juros de mora ao mes (composto: 0.01; simples: 0,
                            porque a SELIC ja contem a mora — livro p. 217-218)
        multa_pct           multa moratoria (padrao 0.02, CDC art. 52 par. 1)
        taxa_parcelamento   taxa media do parcelamento (regime composto)
    """
    rec = caso.get("recalculo")
    if not rec:
        return None
    regime = rec.get("regime", "composto")
    if regime == "composto":
        return _recalcular_composto(caso, rec)
    if regime == "simples":
        return _recalcular_simples(caso, rec)
    raise ValueError(f"regime de recalculo desconhecido: {regime!r}")


def _recalcular_composto(caso, rec):
    """Regime A — EVO com capitalizacao, livro cap. 3.5.

    Rotativo: saldo financiado (total - pago) x taxa media x dias/30.
    Mora: total da fatura x mora_mes x dias/30. Multa: total da fatura x 2%.
    Mora e multa so sao recalculadas nos ciclos em que o banco as cobrou, e
    entram no saldo revisado (p. 78-82): a base menor reduz tambem a mora e a
    multa, e essa reducao aparece em linha propria.
    """
    faturas = caso["faturas"]
    dias_map = rec.get("dias_por_periodo") or {}
    descaracterizar = bool(rec.get("descaracterizar_mora", False))
    mora_mes = D(rec.get("mora_mes", "0.01"))
    ultimo = len(faturas) - 1
    multa_pct = D(rec.get("multa_pct", "0.02"))
    refins = _mapa_refins(caso, rec, faturas)

    open_rev = open_banco = Decimal("0")
    parc_state, parc_info, avisos, linhas = {}, [], [], []
    tot = {k: Decimal("0") for k in (
        "cobrado", "evo", "trad", "mora_cob", "mora_rev", "multa_cob",
        "multa_rev", "expurgo", "parc_banco", "parc_rev")}
    acumulado = Decimal("0")

    for idx, f in enumerate(faturas):
        periodo = f["periodo"]
        x = _ler_fatura(f)
        parc_b, parc_r = _parcelas_revisadas(x, parc_state, avisos, periodo)

        total_banco = open_banco + x["consumo"] + parc_b
        total_rev = open_rev + x["consumo"] - x["expurgo"] + parc_r

        declarado = D(f.get("total_cobrado", 0))
        divergencia = q(total_banco - declarado) if declarado else Decimal("0")

        taxa = _taxa_do_periodo(rec, periodo)
        venc, prox = _data(f.get("vencimento")), (
            _data(faturas[idx + 1].get("vencimento")) if idx + 1 < len(faturas) else None)
        dias = (prox - venc).days if venc and prox else dias_map.get(periodo)
        fator = taxa * D(dias) / TRINTA if dias else taxa
        fator_mora = mora_mes * D(dias) / TRINTA if dias else mora_mes

        pv_b = pv_r = Decimal("0")
        if periodo in refins:
            pv_b, pv_r, pmt_b, pmt_r, info = _parcelar(
                refins[periodo], total_rev, x["pago"], "composto", rec, taxa)
            parc_state[info["id"]] = {"pmt_banco": pmt_b, "pmt_rev": pmt_r}
            parc_info.append(dict(info, periodo=periodo))

        fin_banco = total_banco - x["pago"] - pv_b
        fin_rev = total_rev - x["pago"] - pv_r

        rem_rev = q(fin_rev * fator) if fin_rev > 0 else Decimal("0")
        trad = q(fin_banco * fator) if fin_banco > 0 else Decimal("0")
        if (idx == ultimo and x["rem"] == 0 and not x["tem_mora"]
                and not x["tem_multa"] and periodo not in dias_map):
            rem_rev = trad = Decimal("0")   # ciclo ainda nao encerrado
        if descaracterizar:
            mora_rev = multa_rev = Decimal("0")
        else:
            mora_rev = q(total_rev * fator_mora) if x["tem_mora"] and total_rev > 0 else Decimal("0")
            multa_rev = q(total_rev * multa_pct) if x["tem_multa"] and total_rev > 0 else Decimal("0")

        open_rev = fin_rev + rem_rev + mora_rev + multa_rev
        open_banco = fin_banco + x["rem"] + x["mora"] + x["multa"]

        dif_mes = ((x["rem"] - rem_rev) + (x["mora"] - mora_rev)
                   + (x["multa"] - multa_rev) + x["expurgo"] + (parc_b - parc_r))
        acumulado += dif_mes
        for k, v in (("cobrado", x["rem"]), ("evo", rem_rev), ("trad", trad),
                     ("mora_cob", x["mora"]), ("mora_rev", mora_rev),
                     ("multa_cob", x["multa"]), ("multa_rev", multa_rev),
                     ("expurgo", x["expurgo"]), ("parc_banco", parc_b),
                     ("parc_rev", parc_r)):
            tot[k] += v
        linhas.append({
            "periodo": periodo, "taxa": taxa, "dias": dias,
            "total_rev": q(total_rev), "total_banco": q(total_banco),
            "base_evo": q(fin_rev), "base_banco": q(fin_banco),
            "cobrado": q(x["rem"]), "evo": rem_rev, "trad": trad,
            "moratorio": q(x["mora"] + x["multa"]),
            "moratorio_rev": q(mora_rev + multa_rev),
            "expurgo": q(x["expurgo"]), "parc_banco": q(parc_b), "parc_rev": q(parc_r),
            "dif_mes": q(dif_mes), "acumulado": q(acumulado),
            "saldo_evo": q(open_rev), "saldo_banco": q(open_banco),
            "divergencia": divergencia,
        })

    dif_evo = q(tot["cobrado"] - tot["evo"])
    dif_trad = q(tot["cobrado"] - tot["trad"])
    moratorio_cob = q(tot["mora_cob"] + tot["multa_cob"])
    moratorio_rev = q(tot["mora_rev"] + tot["multa_rev"])
    fora = [l["periodo"] for l in linhas if abs(l["divergencia"]) > Decimal("0.01")]
    return {
        "regime": "composto", "linhas": linhas, "fonte_taxa": rec.get("fonte_taxa"),
        "base_taxa": rec.get("base_taxa", "taxa_media"),
        "periodos_divergentes": fora, "descaracterizar_mora": descaracterizar,
        "cobrado": q(tot["cobrado"]), "evo": q(tot["evo"]), "trad": q(tot["trad"]),
        "moratorio": moratorio_cob, "moratorio_rev": moratorio_rev,
        "mora_cob": q(tot["mora_cob"]), "mora_rev": q(tot["mora_rev"]),
        "multa_cob": q(tot["multa_cob"]), "multa_rev": q(tot["multa_rev"]),
        "diferenca_moratoria": q(moratorio_cob - moratorio_rev),
        "diferenca_evo": dif_evo, "diferenca_tradicional": dif_trad,
        "ganho_evo": q(dif_evo - dif_trad),
        "expurgo": q(tot["expurgo"]),
        "diferenca_parcelas_faturadas": q(tot["parc_banco"] - tot["parc_rev"]),
        "parcelamentos": parc_info, "avisos": avisos,
        "compensavel_total": q(acumulado),
        "saldo_evo_final": q(open_rev), "saldo_banco_final": q(open_banco),
    }


def _recalcular_simples(caso, rec):
    """Regime B — EVO a juros simples, livro cap. 4 (Casos 04 a 06).

    Base de calculo sem juros = total da fatura - pagamento - encargos nao
    pagos. O pagamento quita primeiro os encargos (CC art. 354); o encargo nao
    pago fica acumulado a parte e nao rende juros (p. 206-207 e 216).
    Juros e mora incidem pro rata die sobre a base vigente em cada trecho do
    ciclo: antes do pagamento atrasado e depois dele (p. 217-220). Multa de
    2% sobre o total da fatura quando nao ha pagamento, quando ele fica abaixo
    do minimo ou quando e feito depois do vencimento.
    """
    faturas = caso["faturas"]
    dias_map = rec.get("dias_por_periodo") or {}
    descaracterizar = bool(rec.get("descaracterizar_mora", False))
    mora_mes = D(rec.get("mora_mes", "0"))
    multa_pct = D(rec.get("multa_pct", "0.02"))
    refins = _mapa_refins(caso, rec, faturas)

    open_rev = open_banco = Decimal("0")
    pend = nao_pagos_ant = cob_ant = Decimal("0")
    parc_state, parc_info, avisos, linhas = {}, [], [], []
    tot_cob = tot_dev = tot_exp = tot_pb = tot_pr = acumulado = Decimal("0")

    for idx, f in enumerate(faturas):
        periodo = f["periodo"]
        x = _ler_fatura(f)
        parc_b, parc_r = _parcelas_revisadas(x, parc_state, avisos, periodo)
        cobrados = x["rem"] + x["mora"] + x["multa"]

        enc_tot = nao_pagos_ant + pend
        total_banco = open_banco + x["consumo"] + parc_b + cob_ant
        total_rev = open_rev + x["consumo"] - x["expurgo"] + parc_r + pend

        declarado = D(f.get("total_cobrado", 0))
        divergencia = q(total_banco - declarado) if declarado else Decimal("0")

        taxa = _taxa_do_periodo(rec, periodo)
        venc = _data(f.get("vencimento"))
        prox = _data(faturas[idx + 1].get("vencimento")) if idx + 1 < len(faturas) else None
        dias_ciclo = (prox - venc).days if venc and prox else int(dias_map.get(periodo, 30))

        pv_b = pv_r = Decimal("0")
        if periodo in refins:
            pv_b, pv_r, pmt_b, pmt_r, info = _parcelar(
                refins[periodo], total_rev, x["pago"], "simples", rec, taxa)
            parc_state[info["id"]] = {"pmt_banco": pmt_b, "pmt_rev": pmt_r}
            parc_info.append(dict(info, periodo=periodo))

        # trechos do ciclo: pagamento ate o vencimento conta desde o inicio;
        # pagamento atrasado divide o ciclo em dois (ou mais) trechos
        pago_no_prazo = sum((v for v, d in x["pagamentos"]
                             if d is None or venc is None or d <= venc), Decimal("0"))
        atrasados = sorted(((d, v) for v, d in x["pagamentos"]
                            if d is not None and venc is not None and d > venc))
        marcos, acum, cursor = [], pago_no_prazo, venc
        for d, v in atrasados:
            marcos.append(((d - cursor).days, acum))
            acum += v
            cursor = d
        restante = dias_ciclo - sum(m[0] for m in marcos)
        marcos.append((max(restante, 0), acum))

        juros = mora = Decimal("0")
        trechos = []
        for dias, pago_ate in marcos:
            base = total_rev - pago_ate - max(Decimal("0"), enc_tot - pago_ate) - pv_r
            if base > 0 and dias > 0:
                juros += base * taxa / TRINTA * dias
                mora += base * mora_mes / TRINTA * dias
            trechos.append((dias, q(base)))

        minimo = f.get("pagamento_minimo")
        inadimplente = (
            x["pago"] == 0 or bool(atrasados)
            or (minimo is not None and x["pago"] < D(minimo)))
        if periodo in refins and pv_r >= total_rev - x["pago"] and not atrasados:
            inadimplente = False   # fatura inteira parcelada no prazo
        multa = total_rev * multa_pct if inadimplente and total_rev > 0 else Decimal("0")
        if descaracterizar:
            mora = multa = Decimal("0")
        devido = q(juros + mora + multa)
        if (idx == len(faturas) - 1 and cobrados == 0 and prox is None
                and periodo not in dias_map):
            devido = Decimal("0")           # ciclo ainda nao encerrado

        nao_pagos = max(Decimal("0"), enc_tot - x["pago"])
        dif_mes = cobrados - devido + x["expurgo"] + (parc_b - parc_r)
        acumulado += dif_mes
        tot_cob += cobrados; tot_dev += devido; tot_exp += x["expurgo"]
        tot_pb += parc_b; tot_pr += parc_r
        linhas.append({
            "periodo": periodo, "taxa": taxa, "dias": dias_ciclo,
            "total_rev": q(total_rev), "total_banco": q(total_banco),
            "encargos_totais": q(enc_tot), "nao_pagos": q(nao_pagos),
            "trechos": trechos, "multa": q(multa), "juros": q(juros), "mora": q(mora),
            "cobrado": q(cobrados), "devido": devido, "expurgo": q(x["expurgo"]),
            "parc_banco": q(parc_b), "parc_rev": q(parc_r),
            "dif_mes": q(dif_mes), "acumulado": q(acumulado),
            "divergencia": divergencia,
        })

        open_rev = total_rev - x["pago"] - pv_r
        open_banco = total_banco - x["pago"] - pv_b
        pend, nao_pagos_ant, cob_ant = devido, nao_pagos, cobrados

    fora = [l["periodo"] for l in linhas if abs(l["divergencia"]) > Decimal("0.01")]
    return {
        "regime": "simples", "linhas": linhas, "fonte_taxa": rec.get("fonte_taxa"),
        "base_taxa": rec.get("base_taxa", "taxa_legal_selic"),
        "periodos_divergentes": fora, "descaracterizar_mora": descaracterizar,
        "cobrado": q(tot_cob), "devido": q(tot_dev), "expurgo": q(tot_exp),
        "diferenca_encargos": q(tot_cob - tot_dev),
        "diferenca_parcelas_faturadas": q(tot_pb - tot_pr),
        "parcelamentos": parc_info, "avisos": avisos,
        "compensavel_total": q(acumulado),
        "saldo_rev_final": q(open_rev + pend), "saldo_banco_final": q(open_banco + cob_ant),
    }


def _bloco_parcelamentos(rc, a):
    if not rc["parcelamentos"]:
        return
    a("--- PARCELAMENTOS REFEITOS " + "-" * 41)
    for p in rc["parcelamentos"]:
        a(f"  fatura {p['periodo']} ({p['metodo']}; base: {p['base']})")
        a(f"    banco ...... PV {brl(p['pv_banco'])} | {p['n']} x {brl(p['pmt_banco'])}")
        ent = f" | entrada {brl(p['entrada'])}" if p["entrada"] else ""
        a(f"    revisado ... PV {brl(p['pv_rev'])}{ent} | {p['n_rev']} x "
          f"{brl(p['pmt_rev'])} a {p['taxa']*100:.4f}% a.m.")
        a(f"    diferenca por parcela ............... {brl(p['dif_parcela']):>16}")
        if p["prova"]:
            fv, m = p["prova"]
            ok = "FECHA" if fv == m else "NAO FECHA"
            a(f"    prova real: soma do valor futuro das parcelas {brl(fv)} x "
              f"montante simples {brl(m)} — {ok}")
    a("  >> Parcelas ainda nao faturadas: a diferenca por parcela vale para cada")
    a("     uma. Total nominal so como representacao (livro, p. 85).")
    a("")


def _bloco_comum(rc, a):
    if rc["fonte_taxa"]:
        a(f"  taxa revisada: {rc['fonte_taxa']}  [{rc['base_taxa']}]")
    else:
        a("  >> FONTE DA TAXA NAO INFORMADA. O parecer precisa do codigo da")
        a("     serie do BACEN e da data da consulta. Preencha 'fonte_taxa'.")
    if rc["periodos_divergentes"]:
        a("  >> A cadeia do banco NAO reproduz o total impresso em: "
          + ", ".join(rc["periodos_divergentes"]))
        a("  >> Confira a convencao de lancamento (encargo e pagamento na linha da")
        a("     fatura que os gerou) antes de levar o numero ao parecer.")
    for av in rc["avisos"]:
        a(f"  >> {av}")
    a("")


def relatorio_recalculo(rc):
    if rc["regime"] == "simples":
        return _relatorio_simples(rc)
    L = []
    a = L.append
    a("=" * 68)
    a("RECALCULO REVISADO — METODO EVO, REGIME COMPOSTO (com confronto)")
    a("=" * 68)
    _bloco_comum(rc, a)
    a(f"{'PERIODO':<10}{'BASE EVO':>12}{'COBRADO':>11}{'EVO':>11}{'TRADIC.':>11}{'DIF.ACUM':>13}")
    for l in rc["linhas"]:
        a(f"{l['periodo']:<10}{brl(l['base_evo']):>12}{brl(l['cobrado']):>11}"
          f"{brl(l['evo']):>11}{brl(l['trad']):>11}{brl(l['acumulado']):>13}")
    a("")
    _bloco_parcelamentos(rc, a)
    a("--- CONFRONTO " + "-" * 54)
    a(f"  encargo remuneratorio cobrado ........ {brl(rc['cobrado']):>16}")
    a(f"  (-) devido pelo metodo EVO ........... {brl(rc['evo']):>16}")
    a(f"  (=) DIFERENCA — EVO .................. {brl(rc['diferenca_evo']):>16}")
    a("")
    a(f"  (-) devido pelo metodo tradicional ... {brl(rc['trad']):>16}")
    a(f"  (=) diferenca — tradicional .......... {brl(rc['diferenca_tradicional']):>16}")
    a(f"  diferenca a mais pelo EVO ............ {brl(rc['ganho_evo']):>16}")
    if rc["ganho_evo"] < 0:
        a("  >> O EVO apurou MENOS que o tradicional. Verifique as premissas")
        a("     antes de usar: o resultado nao e automatico.")
    a("")
    a("--- MORA E MULTA (item separado do parecer) " + "-" * 24)
    a(f"  juros de mora: cobrado {brl(rc['mora_cob'])} | revisado {brl(rc['mora_rev'])}")
    a(f"  multa ........ cobrado {brl(rc['multa_cob'])} | revisado {brl(rc['multa_rev'])}")
    a(f"  diferenca moratoria .................. {brl(rc['diferenca_moratoria']):>16}")
    if rc["descaracterizar_mora"]:
        a("  >> mora DESCARACTERIZADA (Tema 28/STJ): mora e multa caem inteiras.")
        a("  >> so sustente isso se a abusividade da normalidade estiver provada.")
    else:
        a("  >> mora mantida: mora e multa recalculadas sobre a base revisada e")
        a("     incorporadas ao saldo (livro, cap. 3.5.3). A diferenca vem so da")
        a("     base menor, nao de exclusao do encargo.")
    a("")
    a("--- COMPENSACAO MES A MES (CC art. 368) " + "-" * 28)
    a(f"  remuneratorio (EVO) .................. {brl(rc['diferenca_evo']):>16}")
    a(f"  (+) moratorio ........................ {brl(rc['diferenca_moratoria']):>16}")
    a(f"  (+) tarifas e seguros expurgados ..... {brl(rc['expurgo']):>16}")
    a(f"  (+) parcelas ja faturadas ............ {brl(rc['diferenca_parcelas_faturadas']):>16}")
    a(f"  (=) DIFERENCA COMPENSAVEL ............ {brl(rc['compensavel_total']):>16}")
    a("")
    a(f"  saldo final sob a taxa revisada ...... {brl(rc['saldo_evo_final']):>16}")
    a(f"  saldo final cobrado .................. {brl(rc['saldo_banco_final']):>16}")
    a("  IOF mantido pelo valor cobrado, embora a base revisada seja menor.")
    a("=" * 68)
    return "\n".join(L)


def _relatorio_simples(rc):
    L = []
    a = L.append
    a("=" * 68)
    a("RECALCULO REVISADO — METODO EVO, REGIME A JUROS SIMPLES")
    a("=" * 68)
    _bloco_comum(rc, a)
    a("  >> Credor fora do SFN. Confira a taxa legal na data de cada ciclo:")
    a("     o livro (2022) usa a SELIC; a norma vigente pode ter mudado.")
    a("")
    a(f"{'PERIODO':<10}{'TOTAL REV':>12}{'ENC.N/PAGO':>12}{'COBRADO':>11}{'DEVIDO':>10}{'DIF.ACUM':>13}")
    for l in rc["linhas"]:
        a(f"{l['periodo']:<10}{brl(l['total_rev']):>12}{brl(l['nao_pagos']):>12}"
          f"{brl(l['cobrado']):>11}{brl(l['devido']):>10}{brl(l['acumulado']):>13}")
    a("")
    _bloco_parcelamentos(rc, a)
    a("--- CONFRONTO " + "-" * 54)
    a(f"  encargos cobrados (rem.+mora+multa) .. {brl(rc['cobrado']):>16}")
    a(f"  (-) devidos a juros simples .......... {brl(rc['devido']):>16}")
    a(f"  (=) diferenca de encargos ............ {brl(rc['diferenca_encargos']):>16}")
    a(f"  (+) tarifas e seguros expurgados ..... {brl(rc['expurgo']):>16}")
    a(f"  (+) parcelas ja faturadas ............ {brl(rc['diferenca_parcelas_faturadas']):>16}")
    a(f"  (=) DIFERENCA COMPENSAVEL ............ {brl(rc['compensavel_total']):>16}")
    if rc["descaracterizar_mora"]:
        a("  >> mora DESCARACTERIZADA: so juros compensatorios no devido.")
    a("")
    a(f"  saldo final revisado ................. {brl(rc['saldo_rev_final']):>16}")
    a(f"  saldo final cobrado .................. {brl(rc['saldo_banco_final']):>16}")
    a("  IOF mantido pelo valor cobrado (tributo; materia da Justica Federal).")
    a("=" * 68)
    return "\n".join(L)


# --------------------------------------------------------------------------
# Autoteste: caso CAIXA / Cartoes CAIXA Visa, fev-out/2025.
# Numeros conferidos contra as 9 faturas. Se este teste quebrar, o motor
# regrediu — nao use em trabalho real ate corrigir.
# --------------------------------------------------------------------------
CASO_TESTE = {
    "caso": {"instituicao": "CAIXA", "produto": "cartao de credito", "regime": "SFN"},
    "faturas": [
        {"periodo": "Fev/2025", "total_cobrado": 2284.38, "lancamentos": [
            {"natureza": "compra", "valor": 2284.38},
            {"natureza": "pagamento", "valor": 2284.38}]},
        {"periodo": "Mar/2025", "total_cobrado": 2868.24, "lancamentos": [
            {"natureza": "compra", "valor": 2868.24},
            {"natureza": "pagamento", "valor": 2868.24}]},
        {"periodo": "Abr/2025", "total_cobrado": 3336.52, "lancamentos": [
            {"natureza": "compra", "valor": 3336.52},
            {"natureza": "pagamento", "valor": 3336.52}]},
        {"periodo": "Mai/2025", "total_cobrado": 6507.11, "lancamentos": [
            {"natureza": "compra", "valor": 6486.35},
            {"natureza": "iof_compra", "valor": 20.76},
            {"natureza": "pagamento", "valor": 3000.00}]},
        {"periodo": "Jun/2025", "total_cobrado": 12441.83, "lancamentos": [
            {"natureza": "compra", "valor": 8465.66},
            {"natureza": "iof_compra", "valor": 9.65},
            {"natureza": "juros_remuneratorios", "valor": 459.41},
            {"natureza": "pagamento", "valor": 2414.02}]},
        {"periodo": "Jul/2025", "total_cobrado": 7504.73, "lancamentos": [
            {"natureza": "compra", "valor": 5208.25},
            {"natureza": "parcela_refin", "valor": 4569.08},
            {"natureza": "iof_financiamento", "valor": 151.42},
            {"natureza": "credito_encargo", "valor": -10.05}]},
        {"periodo": "Ago/2025", "total_cobrado": 14413.78, "lancamentos": [
            {"natureza": "compra", "valor": 3453.88},
            {"natureza": "parcela_refin", "valor": 2284.54},
            {"natureza": "juros_remuneratorios", "valor": 904.68},
            {"natureza": "juros_mora", "valor": 75.05},
            {"natureza": "multa", "valor": 150.09},
            {"natureza": "iof_financiamento", "valor": 40.81}]},
        {"periodo": "Set/2025", "total_cobrado": 21893.21, "lancamentos": [
            {"natureza": "compra", "valor": 3064.19},
            {"natureza": "parcela_refin", "valor": 2284.54},
            {"natureza": "juros_remuneratorios", "valor": 1794.09},
            {"natureza": "juros_mora", "valor": 144.14},
            {"natureza": "multa", "valor": 138.18},
            {"natureza": "iof_financiamento", "valor": 54.29}]},
        {"periodo": "Out/2025", "total_cobrado": 30408.42, "lancamentos": [
            {"natureza": "compra", "valor": 3012.99},
            {"natureza": "parcela_refin", "valor": 2284.54},
            {"natureza": "juros_remuneratorios", "valor": 2772.45},
            {"natureza": "juros_mora", "valor": 218.93},
            {"natureza": "multa", "valor": 149.59},
            {"natureza": "iof_financiamento", "valor": 76.71}]},
    ],
    "parcelas_futuras": [
        {"desc": "PICPAY parcela 10/10", "valor": 951.48},
        {"desc": "VIVASEMPRECOMDI parcelas 09 e 10 de 10", "valor": 181.86},
        {"desc": "RECARGAPAY parcelas 08 e 09 de 09", "valor": 1439.80},
    ],
    "refinanciamentos": [
        {"periodo": "Jul/2025", "principal_creditado": 12441.78,
         "valor_parcela": 2284.54, "n_parcelas": 7, "parcelas_faturadas": 5},
    ],
}

ESPERADO = {
    "consumo": "38180.46", "tributo": "353.64", "pago": "13903.16",
    "futuras": "2573.14", "incontroverso": "27204.08",
    "controvertido_lancado": "6796.56", "juros_embutidos": "3550.00",
    "controvertido_total": "10346.56", "encargos_lancados": "7119.79",
    "consumo_nao_pago": "24630.94", "principal_nao_refaturado": "1019.08",
    "reconstruido": "30408.42", "residuo": "0.00", "acrescimo_periodo": "5777.48",
}


# --------------------------------------------------------------------------
# Autoteste do recalculo composto: caso didatico de tres meses, conferido a mao.
#
#   compra 1.000,00 no mes 1; pagamento de 200,00 por mes; taxa cobrada 12%
#   a.m.; taxa revisada 5% a.m.
#
#   EVO          base  800,00 -> 40,00 | 640,00 -> 32,00 | 472,00 -> 23,60
#                                                        total 95,60
#   tradicional  base  800,00 -> 40,00 | 696,00 -> 34,80 | 579,52 -> 28,98
#                                                        total 103,78
#   cobrado       96,00 + 83,52 + 69,54                   total 249,06
#
#   diferenca EVO 153,46 | tradicional 145,28 | EVO apura 8,18 a mais
# --------------------------------------------------------------------------
CASO_TESTE_EVO = {
    "caso": {"instituicao": "didatico", "produto": "cartao de credito"},
    "faturas": [
        {"periodo": "M1", "total_cobrado": 1000.00, "lancamentos": [
            {"natureza": "compra", "valor": 1000.00},
            {"natureza": "pagamento", "valor": 200.00},
            {"natureza": "juros_remuneratorios", "valor": 96.00}]},
        {"periodo": "M2", "total_cobrado": 896.00, "lancamentos": [
            {"natureza": "pagamento", "valor": 200.00},
            {"natureza": "juros_remuneratorios", "valor": 83.52}]},
        {"periodo": "M3", "total_cobrado": 779.52, "lancamentos": [
            {"natureza": "pagamento", "valor": 200.00},
            {"natureza": "juros_remuneratorios", "valor": 69.54}]},
    ],
    "recalculo": {
        "taxa_revisada": 0.05,
        "fonte_taxa": "caso didatico — sem serie do BACEN",
    },
}

ESPERADO_EVO = {
    "cobrado": "249.06", "evo": "95.60", "trad": "103.78",
    "diferenca_evo": "153.46", "diferenca_tradicional": "145.28",
    "ganho_evo": "8.18", "saldo_evo_final": "495.60",
    "saldo_banco_final": "649.06",
}


# --------------------------------------------------------------------------
# Autoteste do livro, cap. 3.5 (p. 77-85): rotativo 22% cobrado x 12% medio,
# mora 1% a.m. e multa 2% sobre o total da fatura, parcelamento da fatura
# integral no mes 4 em 6 vezes (20% cobrado x 8% medio).
#
#   rotativo revisado 108,00 + 128,71 + 148,58 = 385,29
#   mora revisada      10,00 +  10,73 +  12,38 =  33,11
#   multa revisada     20,00 +  20,76 +  23,96 =  64,72
#   fatura do mes 4 revisada 1.383,12; parcela 299,19 (banco: 536,52)
# --------------------------------------------------------------------------
CASO_LIVRO_CAP3 = {
    "caso": {"instituicao": "exemplo do livro", "produto": "cartao de credito"},
    "faturas": [
        {"periodo": "M1", "total_cobrado": 1000.00, "lancamentos": [
            {"natureza": "compra", "valor": 1000.00},
            {"natureza": "pagamento", "valor": 100.00},
            {"natureza": "juros_remuneratorios", "valor": 198.00},
            {"natureza": "juros_mora", "valor": 10.00},
            {"natureza": "multa", "valor": 20.00}]},
        {"periodo": "M2", "total_cobrado": 1128.00, "lancamentos": [
            {"natureza": "juros_remuneratorios", "valor": 256.43},
            {"natureza": "juros_mora", "valor": 11.66},
            {"natureza": "multa", "valor": 22.56}]},
        {"periodo": "M3", "total_cobrado": 1418.65, "lancamentos": [
            {"natureza": "juros_remuneratorios", "valor": 322.51},
            {"natureza": "juros_mora", "valor": 14.66},
            {"natureza": "multa", "valor": 28.37}]},
        {"periodo": "M4", "total_cobrado": 1784.19, "lancamentos": []},
    ],
    "refinanciamentos": [
        {"periodo": "M5", "fatura_parcelada": "M4", "base": "fatura_integral",
         "principal_creditado": 1784.19, "valor_parcela": 536.52,
         "n_parcelas": 6, "parcelas_faturadas": 0},
    ],
    "recalculo": {
        "regime": "composto", "taxa_revisada": 0.12, "taxa_parcelamento": 0.08,
        "dias_por_periodo": {"M1": 30, "M2": 31, "M3": 31, "M4": 30},
        "fonte_taxa": "exemplo do livro, p. 80 — taxas medias hipoteticas",
    },
}

ESPERADO_CAP3 = {
    "cobrado": "776.94", "evo": "385.29", "mora_cob": "36.32",
    "mora_rev": "33.11", "multa_cob": "70.93", "multa_rev": "64.72",
    "saldo_evo_final": "0.00", "compensavel_total": "401.07",
}


# --------------------------------------------------------------------------
# Autoteste do livro, cap. 4.4 e 4.5 (Casos 04 e 05, p. 208-235): NEWSCORE,
# administradora fora do SFN, 13,99% a.m. revisado a juros simples pela SELIC
# (serie SGS 4390); tarifa de manutencao expurgada; fatura de julho/2020
# parcelada em 6 x 188,49, refeita pelo MQJS.
#
#   devidos por ciclo: 0 | 6,09 | 0,74 | 12,32 | 12,67 | 14,57 | 0,67 | 0,10 |
#   0,86 | 0  (total 48,02); fatura de julho revisada 39,76; parcela 6,67;
#   prova real 40,21 = 40,21.
#
#   O quadro da p. 224 soma 694,06; o motor apura 693,43. A diferenca de 0,63
#   vem de dois numeros transcritos no quadro (11,90 e 14,37) que divergem do
#   proprio texto do livro (12,32 na p. 218 e 14,57 na p. 220).
# --------------------------------------------------------------------------
def _fat(per, venc, total, minimo, compras, pago=None, data_pg=None, cobrado=0):
    lanc = [{"natureza": "tarifa", "valor": 5.99, "expurgar": True}]
    if compras:
        lanc.append({"natureza": "compra", "valor": compras})
    if pago:
        lanc.append({"natureza": "pagamento", "valor": pago, "data": data_pg})
    if cobrado:
        lanc.append({"natureza": "juros_remuneratorios", "valor": cobrado})
    return {"periodo": per, "vencimento": venc, "total_cobrado": total,
            "pagamento_minimo": minimo, "lancamentos": lanc}


CASO_LIVRO_04 = {
    "caso": {"instituicao": "NEWSCORE (exemplo do livro)", "produto": "cartao",
             "regime": "fora do SFN"},
    "faturas": [
        _fat("Out/2019", "2019-10-12", 159.45, 47.84, 153.46, 159.45, "2019-10-10"),
        _fat("Nov/2019", "2019-11-12", 267.71, 80.31, 261.72, cobrado=42.80),
        _fat("Dez/2019", "2019-12-12", 356.02, 106.81, 39.52, 106.81, "2019-12-12", 36.03),
        _fat("Jan/2020", "2020-01-12", 650.76, 195.23, 359.53, 300.00, "2020-01-18", 63.72),
        _fat("Fev/2020", "2020-02-12", 710.37, 213.11, 289.90, cobrado=134.83),
        _fat("Mar/2020", "2020-03-12", 916.49, 274.95, 65.30, 110.00, "2020-03-15", 134.92),
        _fat("Abr/2020", "2020-04-12", 947.40, 284.22, 0, 300.00, "2020-04-12", 90.57),
        _fat("Mai/2020", "2020-05-12", 1042.53, 312.76, 298.57, 500.00, "2020-05-12", 78.43),
        _fat("Jun/2020", "2020-06-12", 626.95, 188.09, 0, cobrado=100.25),
        _fat("Jul/2020", "2020-07-12", 733.19, 219.96, 0),
    ],
    "refinanciamentos": [
        {"periodo": "Ago/2020", "fatura_parcelada": "Jul/2020",
         "base": "fatura_integral", "principal_creditado": 733.19,
         "valor_parcela": 188.49, "n_parcelas": 6, "parcelas_faturadas": 0},
    ],
    "recalculo": {
        "regime": "simples", "base_taxa": "taxa_legal_selic",
        "fonte_taxa": "BACEN/SGS serie 4390 (Selic acumulada no mes), livro p. 215",
        "taxas_por_periodo": {
            "Out/2019": 0.0048, "Nov/2019": 0.0038, "Dez/2019": 0.0037,
            "Jan/2020": 0.0038, "Fev/2020": 0.0029, "Mar/2020": 0.0034,
            "Abr/2020": 0.0028, "Mai/2020": 0.0024, "Jun/2020": 0.0021,
            "Jul/2020": 0.0019},
    },
}

ESPERADO_04_DEVIDOS = ["0.00", "6.09", "0.74", "12.32", "12.67", "14.57",
                       "0.67", "0.10", "0.86", "0.00"]
ESPERADO_04 = {"cobrado": "681.55", "devido": "48.02", "expurgo": "59.90",
               "compensavel_total": "693.43", "saldo_rev_final": "0.00"}


def autoteste():
    falhas = []

    def conferir(rotulo, obtido, esperado):
        if obtido != Decimal(esperado):
            falhas.append(f"  {rotulo}: esperado {esperado}, obtido {obtido}")

    r = apurar(CASO_TESTE)
    print(relatorio(r))
    print()
    for k, v in ESPERADO.items():
        conferir(f"apuracao/{k}", r[k], v)
    x = r["refins"][0]
    if not (0.0669 < x["taxa_mes"] < 0.0671):
        falhas.append(f"  taxa implicita fora da faixa: {x['taxa_mes']:.6f}")

    rc = recalcular(CASO_TESTE_EVO)
    print(relatorio_recalculo(rc))
    print()
    for k, v in ESPERADO_EVO.items():
        conferir(f"didatico/{k}", rc[k], v)
    if rc["periodos_divergentes"]:
        falhas.append(f"  didatico: cadeia nao fecha em {rc['periodos_divergentes']}")

    rc = recalcular(CASO_LIVRO_CAP3)
    print(relatorio_recalculo(rc))
    print()
    for k, v in ESPERADO_CAP3.items():
        conferir(f"livro cap.3/{k}", rc[k], v)
    p = rc["parcelamentos"][0]
    conferir("livro cap.3/fatura parcelada revisada", p["pv_rev"], "1383.12")
    conferir("livro cap.3/parcela revisada", p["pmt_rev"], "299.19")
    conferir("livro cap.3/parcela do banco (Price 20%)",
             q(price_pmt(D("1784.19"), D("0.20"), 6)), "536.52")
    if rc["periodos_divergentes"]:
        falhas.append(f"  livro cap.3: cadeia nao fecha em {rc['periodos_divergentes']}")

    rc = recalcular(CASO_LIVRO_04)
    print(relatorio_recalculo(rc))
    print()
    for k, v in ESPERADO_04.items():
        conferir(f"livro caso 04/{k}", rc[k], v)
    for l, v in zip(rc["linhas"], ESPERADO_04_DEVIDOS):
        conferir(f"livro caso 04/devido {l['periodo']}", l["devido"], v)
    conferir("livro caso 04/fatura julho revisada", rc["linhas"][-1]["total_rev"], "39.76")
    p = rc["parcelamentos"][0]
    conferir("livro caso 05/parcela MQJS", p["pmt_rev"], "6.67")
    fv, m = p["prova"]
    conferir("livro caso 05/prova real (valor futuro)", fv, "40.21")
    conferir("livro caso 05/prova real (montante)", m, "40.21")
    if rc["periodos_divergentes"]:
        falhas.append(f"  livro caso 04: cadeia nao fecha em {rc['periodos_divergentes']}")

    # formulas isoladas, com os numeros do livro
    conferir("livro p.142/Price a taxa media",
             q(price_pmt(D("1748.13") - D("177.81"), D("0.086"), 23)), "158.87")
    conferir("livro caso 06/MQJS", q(mqjs_pmt(D("3963.62"), D("0.01"), 19)), "227.75")

    if falhas:
        print("AUTOTESTE FALHOU:")
        print("\n".join(falhas))
        return 1
    print("AUTOTESTE OK — apuracao, recalculo composto e recalculo a juros simples")
    print("conferem com o caso CAIXA, o caso didatico e os exemplos do livro.")
    return 0


def main():
    if "--autoteste" in sys.argv:
        sys.exit(autoteste())
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    with open(sys.argv[1], encoding="utf-8") as fh:
        caso = json.load(fh)
    r = apurar(caso)
    print(relatorio(r))
    rc = recalcular(caso)
    if rc:
        print()
        print(relatorio_recalculo(rc))


if __name__ == "__main__":
    main()
