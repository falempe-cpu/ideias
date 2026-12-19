#!/usr/bin/env python3
"""
Reconstrucao analitica de operacao de credito fechada.

CCB, consignado, financiamento de veiculo e emprestimo pessoal. Decompoe o
valor financiado, extrai a taxa efetivamente praticada, remonta a tabela de
amortizacao, apura o saldo devedor correto para quitacao antecipada, roda
cenarios de recalculo e executa a prova real.

Uso:
    python3 reconstruir_emprestimo.py caso.json
    python3 reconstruir_emprestimo.py --autoteste

Toda aritmetica em Decimal. Nenhum valor deste script pode ser reproduzido a
mao no parecer: copie da saida.
"""

import json
import sys
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")

# natureza do custo embutido -> tratamento na apuracao
NATUREZAS_CUSTO = {
    "tarifa":  "controvertido",   # sujeita a Tema 958/STJ, caso a caso
    "seguro":  "controvertido",   # venda casada, Tema 972/STJ
    "tributo": "devido",          # IOF nao se afasta em revisional
    "outro":   "controvertido",
}


def D(v):
    return Decimal(str(v))


def q(v):
    return v.quantize(CENT, rounding=ROUND_HALF_UP)


def brl(v):
    s = f"{abs(q(v)):,.2f}".replace(",", "_").replace(".", ",").replace("_", ".")
    return f"-R$ {s}" if v < 0 else f"R$ {s}"


def pct(i, casas=4):
    return f"{i * 100:.{casas}f}%"


# --------------------------------------------------------------------------
# Nucleo financeiro
# --------------------------------------------------------------------------

def taxa_implicita(pv, pmt, n):
    """Taxa mensal do Sistema Frances (Price) por biseccao. Retorna float.

    Mesmo metodo do motor de cartao, para que as duas skills produzam a mesma
    taxa diante do mesmo fluxo.
    """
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


def pmt_price(pv, i, n):
    """Prestacao da Price. pv e i em Decimal, n inteiro."""
    if i == 0:
        return q(pv / D(n))
    fator = (1 + i) ** n
    return q(pv * i * fator / (fator - 1))


def valor_presente(pmt, i, n):
    """Valor presente de n prestacoes iguais. E o saldo devedor correto para
    quitacao antecipada: CDC art. 52, par. 2 manda reduzir proporcionalmente
    os juros, o que significa descontar, nao somar as parcelas vincendas."""
    if n <= 0:
        return Decimal("0")
    if i == 0:
        return q(pmt * D(n))
    return q(pmt * (1 - (1 + i) ** -n) / i)


def tabela_price(pv, i, n, pmt=None):
    """Tabela de amortizacao Price. A ultima parcela absorve o residuo de
    arredondamento, como fazem os sistemas bancarios."""
    pmt = pmt if pmt is not None else pmt_price(pv, i, n)
    saldo = pv
    linhas = []
    for k in range(1, n + 1):
        juros = q(saldo * i)
        if k == n:
            amort = saldo
            parcela = q(juros + amort)
        else:
            amort = q(pmt - juros)
            parcela = pmt
        saldo = q(saldo - amort)
        linhas.append({"n": k, "parcela": parcela, "juros": juros,
                       "amortizacao": amort, "saldo": saldo})
    return linhas


def tabela_sac(pv, i, n):
    amort = q(pv / D(n))
    saldo = pv
    linhas = []
    for k in range(1, n + 1):
        juros = q(saldo * i)
        a = saldo if k == n else amort
        parcela = q(juros + a)
        saldo = q(saldo - a)
        linhas.append({"n": k, "parcela": parcela, "juros": juros,
                       "amortizacao": a, "saldo": saldo})
    return linhas


def monta_tabela(sistema, pv, i, n, pmt=None):
    if sistema == "sac":
        return tabela_sac(pv, i, n)
    return tabela_price(pv, i, n, pmt)


# --------------------------------------------------------------------------
# Apuracao
# --------------------------------------------------------------------------

def apurar(caso):
    op = caso["operacao"]
    sistema = op.get("sistema", "price").lower()
    n = int(op["n_parcelas"])
    pmt = D(op["valor_parcela"])
    liquido = D(op["valor_liquido_liberado"])

    custos, custo_devido, custo_controvertido = [], Decimal("0"), Decimal("0")
    for c in op.get("custos_financiados", []):
        nat = c.get("natureza", "outro")
        if nat not in NATUREZAS_CUSTO:
            raise ValueError(f"natureza de custo desconhecida: {nat!r}")
        v = D(c["valor"])
        custos.append({"desc": c["desc"], "valor": v, "natureza": nat,
                       "destino": NATUREZAS_CUSTO[nat]})
        if NATUREZAS_CUSTO[nat] == "devido":
            custo_devido += v
        else:
            custo_controvertido += v

    financiado = q(liquido + custo_devido + custo_controvertido)
    total_pago = q(pmt * D(n))

    # --- taxas
    i_financiado = taxa_implicita(financiado, pmt, n)   # o que se cobra sobre o financiado
    i_liquido = taxa_implicita(liquido, pmt, n)         # custo real de quem recebeu o liquido
    i_contratada = op.get("taxa_contratada_mes")
    i_contratada = D(i_contratada) if i_contratada is not None else None

    # PMT que decorreria da taxa contratada: divergencia denuncia custo oculto
    pmt_teorica = pmt_price(financiado, i_contratada, n) if i_contratada is not None else None

    # Sumula 541/STJ: taxa anual acima do duodecuplo da mensal indica
    # capitalizacao mensal expressamente pactuada.
    duodecuplo = None
    if i_contratada is not None and op.get("taxa_contratada_ano") is not None:
        i_ano = D(op["taxa_contratada_ano"])
        duodecuplo = {
            "mensal": i_contratada, "anual_contratada": i_ano,
            "duodecuplo": q(i_contratada * 12 * 100) / 100,
            "anual_composta": (1 + i_contratada) ** 12 - 1,
            "supera": i_ano > i_contratada * 12,
        }

    # --- tabela sob a taxa efetivamente praticada
    i_apurada = D(str(round(i_financiado, 10)))
    tabela = monta_tabela(sistema, financiado, i_apurada, n, pmt)
    juros_total = q(sum((l["juros"] for l in tabela), Decimal("0")))
    amort_total = q(sum((l["amortizacao"] for l in tabela), Decimal("0")))

    # --- saldo devedor para quitacao antecipada
    quitacao = None
    sd = caso.get("saldo_devedor_informado")
    if sd:
        k = int(sd["apos_parcela"])
        restantes = n - k
        correto = valor_presente(pmt, i_apurada, restantes)
        soma_bruta = q(pmt * D(restantes))
        informado = D(sd["valor"])
        quitacao = {
            "apos_parcela": k, "restantes": restantes,
            "soma_parcelas_vincendas": soma_bruta,
            "saldo_correto": correto, "saldo_informado": informado,
            "excesso": q(informado - correto),
        }

    # --- cenarios de recalculo
    cenarios = []
    cfg = caso.get("cenarios", {})

    def add_cenario(nome, pv_c, i_c, base):
        p = pmt_price(pv_c, i_c, n) if sistema != "sac" else None
        if p is None:  # SAC: compara pelo total, nao pela parcela fixa
            t = q(sum((l["parcela"] for l in tabela_sac(pv_c, i_c, n)), Decimal("0")))
            p = q(t / D(n))
        else:
            t = q(p * D(n))
        cenarios.append({
            "nome": nome, "pv": pv_c, "taxa": i_c, "pmt": p, "total": t,
            "diferenca_total": q(base - t),
            "diferenca_parcela": q((base - t) / D(n)),
        })

    tm = cfg.get("taxa_media_bacen_mes")
    if tm is not None:
        add_cenario("Taxa media BACEN, mesmo valor financiado",
                    financiado, D(tm), total_pago)
    if custo_controvertido > 0:
        add_cenario("Expurgo de tarifas e seguros, taxa praticada",
                    q(financiado - custo_controvertido), i_apurada, total_pago)
    if tm is not None and custo_controvertido > 0:
        add_cenario("Expurgo de custos + taxa media BACEN",
                    q(financiado - custo_controvertido), D(tm), total_pago)
    if caso.get("caso", {}).get("regime", "SFN").upper() != "SFN":
        simples = q(financiado * (1 + i_apurada * D(n)))
        cenarios.append({
            "nome": "Juros simples (credor fora do SFN)", "pv": financiado,
            "taxa": i_apurada, "pmt": q(simples / D(n)), "total": simples,
            "diferenca_total": q(total_pago - simples),
            "diferenca_parcela": q((total_pago - simples) / D(n)),
        })

    # O arredondamento da ultima parcela impede que juros + custos fechem
    # exatamente com o custo total. A diferenca e centavos, mas fica visivel:
    # numero que nao fecha e numero que a outra parte usa.
    custo_total = q(total_pago - liquido)
    ajuste = q(custo_total - juros_total - custo_devido - custo_controvertido)

    # --- prova real
    saldo_final = tabela[-1]["saldo"]
    fecha_tabela = saldo_final == 0 and amort_total == financiado
    fecha_quitacao = quitacao is None or quitacao["excesso"] == 0

    return {
        "sistema": sistema, "n": n, "pmt": pmt,
        "liquido": q(liquido), "custos": custos,
        "custo_devido": q(custo_devido),
        "custo_controvertido": q(custo_controvertido),
        "financiado": financiado, "total_pago": total_pago,
        "juros_total": juros_total, "amort_total": amort_total,
        "custo_total_credito": custo_total, "ajuste_arredondamento": ajuste,
        "peso_custos": (custo_devido + custo_controvertido) / financiado * 100,
        "i_financiado": i_financiado, "i_liquido": i_liquido,
        "i_contratada": i_contratada, "pmt_teorica": pmt_teorica,
        "sobrepreco_parcela": q(pmt - pmt_teorica) if pmt_teorica is not None else None,
        "duodecuplo": duodecuplo, "tabela": tabela, "quitacao": quitacao,
        "cenarios": cenarios, "saldo_final": saldo_final,
        "fecha_tabela": fecha_tabela, "fecha_quitacao": fecha_quitacao,
    }


# --------------------------------------------------------------------------
# Relatorio
# --------------------------------------------------------------------------

def relatorio(r, tabela_completa=False):
    L = []
    a = L.append
    a("=" * 70)
    a("RECONSTRUCAO ANALITICA — OPERACAO DE CREDITO FECHADA")
    a("=" * 70)
    a("")
    a("--- COMPOSICAO DO VALOR FINANCIADO " + "-" * 35)
    a(f"  valor liquido liberado ............... {brl(r['liquido']):>16}")
    for c in r["custos"]:
        marca = "[devido]" if c["destino"] == "devido" else "[controvertido]"
        a(f"  (+) {c['desc'][:32]:<32} {brl(c['valor']):>16}   {marca}")
    a(f"  (=) VALOR FINANCIADO ................. {brl(r['financiado']):>16}")
    a(f"      custos embutidos = {r['peso_custos']:.2f}% do financiado")
    a("")
    a("--- TAXAS " + "-" * 60)
    a(f"  taxa implicita sobre o financiado .... {pct(r['i_financiado']):>16} a.m.")
    a(f"                                        {pct((1+r['i_financiado'])**12-1, 2):>16} a.a.")
    a(f"  taxa efetiva sobre o liquido (CET) ... {pct(r['i_liquido']):>16} a.m.")
    a(f"                                        {pct((1+r['i_liquido'])**12-1, 2):>16} a.a.")
    if r["i_contratada"] is not None:
        a(f"  taxa contratada informada ............ {pct(float(r['i_contratada'])):>16} a.m.")
        a(f"  parcela pela taxa contratada ......... {brl(r['pmt_teorica']):>16}")
        a(f"  parcela efetivamente cobrada ......... {brl(r['pmt']):>16}")
        a(f"  DIFERENCA POR PARCELA ................ {brl(r['sobrepreco_parcela']):>16}")
        if r["sobrepreco_parcela"] > 0:
            a("  >> Parcela ACIMA da que decorre da taxa informada. Ha custo nao")
            a("     explicado pela taxa: investigue antes de concluir.")
        elif r["sobrepreco_parcela"] < 0:
            a("  >> Parcela ABAIXO da que decorre da taxa informada. A cobranca")
            a("     favorece o mutuario neste ponto: NAO ha tese aqui. Registre")
            a("     o achado no parecer em vez de omiti-lo.")
    a("")
    d = r["duodecuplo"]
    if d:
        a("--- CAPITALIZACAO (teste da Sumula 541/STJ) " + "-" * 26)
        a(f"  taxa mensal contratada ............... {pct(float(d['mensal'])):>16}")
        a(f"  duodecuplo da mensal (12x) ........... {pct(float(d['duodecuplo'])):>16}")
        a(f"  taxa anual contratada ................ {pct(float(d['anual_contratada'])):>16}")
        a(f"  anual composta equivalente ........... {pct(float(d['anual_composta'])):>16}")
        if d["supera"]:
            a("  >> Anual supera o duodecuplo: capitalizacao mensal pactuada.")
            a("     Atacar capitalizacao aqui tende a falhar. Ataque a taxa.")
        else:
            a("  >> Anual NAO supera o duodecuplo: capitalizacao mensal nao")
            a("     esta expressamente pactuada por esse criterio.")
        a("")
    a("--- CUSTO DO CREDITO " + "-" * 49)
    a(f"  total pago ({r['n']} x {brl(r['pmt'])}) {'':<8} {brl(r['total_pago']):>16}")
    a(f"  (-) valor liquido recebido ........... {brl(r['liquido']):>16}")
    a(f"  (=) CUSTO TOTAL DO CREDITO ........... {brl(r['custo_total_credito']):>16}")
    a(f"      dos quais juros ................. {brl(r['juros_total']):>16}")
    a(f"      dos quais custos embutidos ...... "
      f"{brl(r['custo_devido'] + r['custo_controvertido']):>16}")
    if r["ajuste_arredondamento"] != 0:
        a(f"      ajuste da ultima parcela ........ "
          f"{brl(r['ajuste_arredondamento']):>16}")
    a("")
    q_ = r["quitacao"]
    if q_:
        a("--- QUITACAO ANTECIPADA (CDC art. 52, par. 2) " + "-" * 24)
        a(f"  posicao: apos a parcela {q_['apos_parcela']}, restam {q_['restantes']}")
        a(f"  soma bruta das vincendas ............. {brl(q_['soma_parcelas_vincendas']):>16}")
        a(f"  saldo correto (valor presente) ....... {brl(q_['saldo_correto']):>16}")
        a(f"  saldo informado pela instituicao ..... {brl(q_['saldo_informado']):>16}")
        a(f"  EXCESSO .............................. {brl(q_['excesso']):>16}")
        a("")
    if r["cenarios"]:
        a("--- CENARIOS DE RECALCULO " + "-" * 44)
        a(f"  {'CENARIO':<44}{'PARCELA':>12}{'DIFERENCA':>14}")
        for c in r["cenarios"]:
            a(f"  {c['nome'][:44]:<44}{brl(c['pmt']):>12}{brl(c['diferenca_total']):>14}")
        a("")
        a("  Diferenca = total contratado menos total do cenario. E hipotese de")
        a("  recalculo, nao conclusao: a escolha do criterio cabe ao Juizo.")
        a("")
    if tabela_completa:
        a("--- TABELA DE AMORTIZACAO " + "-" * 44)
        a(f"  {'N':>4}{'PARCELA':>13}{'JUROS':>13}{'AMORTIZACAO':>15}{'SALDO':>15}")
        for l in r["tabela"]:
            a(f"  {l['n']:>4}{brl(l['parcela']):>13}{brl(l['juros']):>13}"
              f"{brl(l['amortizacao']):>15}{brl(l['saldo']):>15}")
        a("")
    a("--- PROVA REAL " + "-" * 55)
    a(f"  soma das amortizacoes ................ {brl(r['amort_total']):>16}")
    a(f"  valor financiado ..................... {brl(r['financiado']):>16}")
    a(f"  saldo apos a ultima parcela .......... {brl(r['saldo_final']):>16}")
    if r["fecha_tabela"]:
        a("  >> TABELA FECHA. As amortizacoes esgotam o principal.")
    else:
        a("  >> TABELA NAO FECHA. Ha erro de premissa, taxa ou prazo.")
        a("  >> NAO PROSSIGA sem investigar ou sem registrar ressalva expressa.")
    if q_:
        if r["fecha_quitacao"]:
            a("  >> Saldo informado confere com o valor presente das vincendas.")
        else:
            a(f"  >> Saldo informado diverge em {brl(q_['excesso'])}. Ha cobranca de")
            a("     juros nao incorridos, erro de premissa ou encargo nao declarado.")
            a("  >> NAO PROSSIGA sem investigar ou sem registrar ressalva expressa.")
    a("=" * 70)
    return "\n".join(L)


# --------------------------------------------------------------------------
# Autoteste
#
# Tres blocos:
#   1. Ancoras fechadas — casos pequenos conferiveis a mao com a formula da
#      Price e do SAC. Testam o motor contra a matematica, nao contra si mesmo.
#   2. Caso sintetico completo — regressao. NAO e caso real: os numeros foram
#      construidos, nao extraidos de contrato. Serve para detectar mudanca de
#      comportamento, nao para validar pratica de mercado.
#   3. Prova real negativa — caso que precisa ser reprovado. Se ele passar, a
#      prova real virou enfeite.
# --------------------------------------------------------------------------

CASO_TESTE = {
    "caso": {"instituicao": "sintetico", "produto": "veiculo", "regime": "SFN"},
    "operacao": {
        "valor_liquido_liberado": 30000.00,
        "custos_financiados": [
            {"desc": "Tarifa de cadastro", "valor": 900.00, "natureza": "tarifa"},
            {"desc": "Registro de contrato", "valor": 300.00, "natureza": "tarifa"},
            {"desc": "Seguro prestamista", "valor": 1500.00, "natureza": "seguro"},
            {"desc": "IOF", "valor": 850.00, "natureza": "tributo"},
        ],
        "n_parcelas": 48,
        "valor_parcela": 1150.00,
        "taxa_contratada_mes": 0.0199,
        "taxa_contratada_ano": 0.2669,
        "sistema": "price",
    },
    "cenarios": {"taxa_media_bacen_mes": 0.0165, "serie_bacen": "20749"},
    "saldo_devedor_informado": {"apos_parcela": 24, "valor": 27600.00},
}


def _ancoras():
    """Casos pequenos, conferiveis a mao. PV 1.000, i 1%, n 2."""
    falhas = []
    pv, i, n = D("1000"), D("0.01"), 2

    p = pmt_price(pv, i, n)
    if p != Decimal("507.51"):
        falhas.append(f"  ancora Price PMT: esperado 507.51, obtido {p}")

    t = tabela_price(pv, i, n)
    esperado = [("10.00", "497.51", "502.49"), ("5.02", "502.49", "0.00")]
    for k, (j, am, sal) in enumerate(esperado):
        if (t[k]["juros"], t[k]["amortizacao"], t[k]["saldo"]) != \
           (Decimal(j), Decimal(am), Decimal(sal)):
            falhas.append(f"  ancora Price linha {k+1}: obtido {t[k]}")

    s = tabela_sac(pv, i, n)
    if (s[0]["parcela"], s[1]["parcela"]) != (Decimal("510.00"), Decimal("505.00")):
        falhas.append(f"  ancora SAC: obtido {s[0]['parcela']} e {s[1]['parcela']}")

    ti = taxa_implicita(pv, p, n)
    if not (0.00995 < ti < 0.01005):
        falhas.append(f"  ancora taxa implicita: esperado ~1%, obtido {ti:.6f}")

    vp = valor_presente(p, i, n)
    if abs(vp - pv) > Decimal("0.01"):
        falhas.append(f"  ancora valor presente: esperado ~1000, obtido {vp}")
    return falhas


ESPERADO = {
    "financiado": "33550.00", "custo_devido": "850.00",
    "custo_controvertido": "2700.00", "total_pago": "55200.00",
    "custo_total_credito": "25200.00", "amort_total": "33550.00",
    "saldo_final": "0.00",
}


def autoteste():
    falhas = _ancoras()
    if falhas:
        print("AUTOTESTE FALHOU nas ancoras fechadas:")
        print("\n".join(falhas))
        return 1

    r = apurar(CASO_TESTE)
    print(relatorio(r))
    print()

    for k, v in ESPERADO.items():
        if r[k] != Decimal(v):
            falhas.append(f"  {k}: esperado {v}, obtido {r[k]}")
    if not (0.0224 < r["i_financiado"] < 0.0226):
        falhas.append(f"  taxa implicita fora da faixa: {r['i_financiado']:.6f}")
    if abs(r["ajuste_arredondamento"]) > Decimal("0.10"):
        falhas.append(f"  ajuste de arredondamento alto: {r['ajuste_arredondamento']}")
    if r["i_liquido"] <= r["i_financiado"]:
        falhas.append("  taxa sobre o liquido deveria superar a do financiado")
    if r["sobrepreco_parcela"] <= 0:
        falhas.append("  sobrepreco por parcela deveria ser positivo neste caso")
    if not r["fecha_tabela"]:
        falhas.append("  tabela do caso de referencia nao fechou")

    # bloco 3: a prova real precisa REPROVAR um saldo inflado
    ruim = json.loads(json.dumps(CASO_TESTE))
    ruim["saldo_devedor_informado"]["valor"] = 99999.00
    if apurar(ruim)["fecha_quitacao"]:
        falhas.append("  prova real aceitou saldo informado absurdo")

    if falhas:
        print("AUTOTESTE FALHOU:")
        print("\n".join(falhas))
        return 1
    print("AUTOTESTE OK — ancoras fechadas, regressao e prova real negativa.")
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
    print(relatorio(r, tabela_completa="--tabela" in sys.argv))


if __name__ == "__main__":
    main()
