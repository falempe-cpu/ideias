#!/usr/bin/env python3
"""
Reconstrucao analitica de credito rotativo em conta corrente.

Cheque especial, conta garantida, capital de giro rotativo e floor plan.
Remonta o saldo devedor dia a dia, apura os numeros devedores pelo metodo
hamburgues, identifica por aderencia o criterio de calculo efetivamente
praticado, isola o efeito da capitalizacao e roda a prova real.

Uso:
    python3 reconstruir_hamburgues.py caso.json
    python3 reconstruir_hamburgues.py caso.json --dias      # timeline diaria
    python3 reconstruir_hamburgues.py --autoteste

Toda aritmetica em Decimal. Nenhum valor deste script pode ser reproduzido a
mao no parecer: copie da saida.
"""

import json
import sys
from datetime import date, timedelta
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")
DIAS_MES = Decimal("30")   # convencao bancaria: taxa mensal / 30 = taxa diaria

# Encargos lancados em conta. Juros e o unico que define data de apuracao.
NATUREZAS_ENCARGO = {
    "juros_remuneratorios": "controvertido",
    "juros_mora":           "controvertido",
    "multa":                "controvertido",
    "tarifa":               "controvertido",
    "iof":                  "tributo",
}

CRITERIOS = ("hamburgues_simples", "mensal_composto", "diario_composto")


def D(v):
    return Decimal(str(v))


def q(v):
    return v.quantize(CENT, rounding=ROUND_HALF_UP)


def brl(v):
    s = f"{abs(q(v)):,.2f}".replace(",", "_").replace(".", ",").replace("_", ".")
    return f"-R$ {s}" if v < 0 else f"R$ {s}"


def pct(i, casas=4):
    return f"{float(i) * 100:.{casas}f}%"


def dt(s):
    return date.fromisoformat(s)


def taxa_diaria_composta(i_m):
    """Taxa diaria equivalente a mensal, na convencao de 30 dias."""
    return D(str((1 + float(i_m)) ** (1 / 30) - 1))


# --------------------------------------------------------------------------
# Simulacao dia a dia
# --------------------------------------------------------------------------

def simular(saldo_inicial, eventos, apuracoes, taxa_de, criterio,
            eventos_pos=None, registrar_dias=False):
    """Percorre o periodo dia a dia e devolve juros por periodo de apuracao.

    eventos     : dict data -> Decimal, aplicados ANTES da apropriacao do dia
    eventos_pos : dict data -> Decimal, aplicados DEPOIS. E onde entram os
                  encargos lancados: o juros debitado na data de apuracao nao
                  pode render juros no proprio periodo em que foi apurado.
    apuracoes   : lista ordenada de datas em que os juros sao debitados
    taxa_de     : funcao data -> taxa mensal (Decimal)
    criterio    : hamburgues_simples | mensal_composto | diario_composto

    hamburgues_simples nao incorpora os juros ao saldo: eles se acumulam em
    apartado e nao rendem juros. E o cenario de recalculo, nao o de cobranca.
    """
    if criterio not in CRITERIOS:
        raise ValueError(f"criterio desconhecido: {criterio!r}")

    eventos_pos = eventos_pos or {}
    datas = list(eventos) + list(eventos_pos) + apuracoes
    inicio, fim = min(datas), max(datas)
    saldo = D(saldo_inicial)
    acumulado = Decimal("0")
    numeros = Decimal("0")     # soma dos saldos devedores diarios
    dias_dev = 0
    periodos, timeline = [], []
    apur = set(apuracoes)

    d = inicio
    while d <= fim:
        saldo += eventos.get(d, Decimal("0"))
        i_m = taxa_de(d)
        j_dia = Decimal("0")
        if saldo < 0 and i_m is not None:
            numeros += -saldo
            dias_dev += 1
            if criterio == "diario_composto":
                j_dia = -saldo * taxa_diaria_composta(i_m)
                saldo -= j_dia
            else:
                j_dia = -saldo * i_m / DIAS_MES
            acumulado += j_dia
        if d in apur:
            juros = q(acumulado)
            periodos.append({"data": d, "juros": juros, "numeros": q(numeros),
                             "dias_devedores": dias_dev, "taxa": i_m})
            if criterio == "mensal_composto":
                saldo -= juros
            acumulado = Decimal("0")
            numeros = Decimal("0")
            dias_dev = 0
        saldo += eventos_pos.get(d, Decimal("0"))
        if registrar_dias:
            timeline.append({"data": d, "saldo": saldo, "juros_dia": j_dia})
        d += timedelta(days=1)

    return {"periodos": periodos, "saldo_final": saldo,
            "juros_total": q(sum((p["juros"] for p in periodos), Decimal("0"))),
            "timeline": timeline}


def taxa_constante(valor):
    v = D(valor) if valor is not None else None
    return lambda _d: v


def taxa_por_faixa(faixas, fallback=None):
    """faixas: lista de {inicio, fim, taxa_mes}."""
    tab = [(dt(f["inicio"]), dt(f["fim"]), D(f["taxa_mes"])) for f in faixas]

    def f(d):
        for ini, fim, t in tab:
            if ini <= d <= fim:
                return t
        return fallback
    return f


# --------------------------------------------------------------------------
# Apuracao
# --------------------------------------------------------------------------

def apurar(caso):
    saldo_inicial = D(caso.get("saldo_inicial", 0))
    limite = D(caso["limite"]) if caso.get("limite") is not None else None

    movimentos = {}
    for m in caso.get("movimentos", []):
        d = dt(m["data"])
        movimentos[d] = movimentos.get(d, Decimal("0")) + D(m["valor"])

    enc_por_data, enc_sem_juros, enc_por_natureza = {}, {}, {}
    apuracoes = []
    for e in caso.get("encargos_lancados", []):
        nat = e["natureza"]
        if nat not in NATUREZAS_ENCARGO:
            raise ValueError(f"natureza de encargo desconhecida: {nat!r}")
        d, v = dt(e["data"]), D(e["valor"])
        enc_por_data[d] = enc_por_data.get(d, Decimal("0")) - v  # debito
        if nat != "juros_remuneratorios":
            enc_sem_juros[d] = enc_sem_juros.get(d, Decimal("0")) - v
        enc_por_natureza[nat] = enc_por_natureza.get(nat, Decimal("0")) + v
        if nat == "juros_remuneratorios":
            apuracoes.append(d)
    apuracoes = sorted(set(apuracoes))
    if not apuracoes:
        raise ValueError("sem lancamento de juros: nao ha data de apuracao. "
                         "Informe ao menos um encargo 'juros_remuneratorios'.")

    juros_lancados = enc_por_natureza.get("juros_remuneratorios", Decimal("0"))

    # timeline como cobrada: movimentos durante o dia, encargos ao final dele

    # --- prova real documental: independe de qualquer modelo de taxa
    soma_mov = sum(movimentos.values(), Decimal("0"))
    soma_enc = sum(enc_por_data.values(), Decimal("0"))
    reconstruido = q(saldo_inicial + soma_mov + soma_enc)
    cobrado = D(caso["saldo_final_cobrado"]) if caso.get("saldo_final_cobrado") is not None else None
    residuo = q(reconstruido - cobrado) if cobrado is not None else None

    # --- numeros devedores sobre a conta como cobrada (taxa irrelevante aqui)
    base = simular(saldo_inicial, movimentos, apuracoes, taxa_constante(0),
                   "hamburgues_simples", eventos_pos=enc_por_data,
                   registrar_dias=True)

    # --- taxa apurada por periodo: juros lancados / numeros x 30
    lanc_por_data = {}
    for e in caso.get("encargos_lancados", []):
        if e["natureza"] == "juros_remuneratorios":
            d = dt(e["data"])
            lanc_por_data[d] = lanc_por_data.get(d, Decimal("0")) + D(e["valor"])
    periodos_taxa = []
    for p in base["periodos"]:
        lanc = lanc_por_data.get(p["data"], Decimal("0"))
        t = (lanc * DIAS_MES / p["numeros"]) if p["numeros"] > 0 else None
        periodos_taxa.append({
            "data": p["data"], "numeros": p["numeros"],
            "dias_devedores": p["dias_devedores"], "juros_lancado": lanc,
            "taxa_apurada": t,
        })
    num_tot = sum((p["numeros"] for p in periodos_taxa), Decimal("0"))
    lanc_tot = sum((p["juros_lancado"] for p in periodos_taxa), Decimal("0"))
    taxa_media_apurada = (lanc_tot * DIAS_MES / num_tot) if num_tot > 0 else None

    # --- teste de aderencia: qual criterio reproduz os juros lancados?
    taxa_ref = caso.get("taxa_contratada_mes")
    taxa_fn = (taxa_por_faixa(caso["periodos_taxa"], taxa_media_apurada)
               if caso.get("periodos_taxa")
               else taxa_constante(taxa_ref if taxa_ref is not None else taxa_media_apurada))
    aderencia = []
    for c in CRITERIOS:
        s = simular(saldo_inicial, movimentos, apuracoes, taxa_fn, c,
                    eventos_pos=enc_sem_juros)
        dif = q(s["juros_total"] - juros_lancados)
        rel = (abs(dif) / juros_lancados * 100) if juros_lancados else None
        aderencia.append({"criterio": c, "juros": s["juros_total"],
                          "diferenca": dif, "relativa": rel})
    melhor = min(aderencia, key=lambda x: abs(x["diferenca"]))

    # --- efeito da capitalizacao, a mesma taxa
    comp = simular(saldo_inicial, movimentos, apuracoes, taxa_fn,
                   "mensal_composto", eventos_pos=enc_sem_juros)
    simp = simular(saldo_inicial, movimentos, apuracoes, taxa_fn,
                   "hamburgues_simples", eventos_pos=enc_sem_juros)
    efeito_capitalizacao = q(comp["juros_total"] - simp["juros_total"])

    # --- cenario: taxa media do BACEN pelo hamburgues simples
    cenarios = []
    tm = caso.get("cenarios", {}).get("taxa_media_bacen_mes")
    if tm is not None:
        s = simular(saldo_inicial, movimentos, apuracoes,
                    taxa_constante(tm), "hamburgues_simples",
                    eventos_pos=enc_sem_juros)
        cenarios.append({"nome": "Taxa media BACEN, juros simples",
                         "taxa": D(tm), "juros": s["juros_total"],
                         "diferenca": q(juros_lancados - s["juros_total"])})
    if taxa_ref is not None:
        s = simular(saldo_inicial, movimentos, apuracoes,
                    taxa_constante(taxa_ref), "hamburgues_simples",
                    eventos_pos=enc_sem_juros)
        cenarios.append({"nome": "Taxa contratada, juros simples",
                         "taxa": D(taxa_ref), "juros": s["juros_total"],
                         "diferenca": q(juros_lancados - s["juros_total"])})
    cenarios.append({"nome": "Taxa apurada, juros simples", "taxa": taxa_fn(apuracoes[0]),
                     "juros": simp["juros_total"],
                     "diferenca": q(juros_lancados - simp["juros_total"])})

    # --- excesso sobre o limite contratado
    excesso = None
    if limite is not None:
        dias_ex = [x for x in base["timeline"] if x["saldo"] < -limite]
        if dias_ex:
            pior = min(dias_ex, key=lambda x: x["saldo"])
            excesso = {
                "dias": len(dias_ex),
                "maior_excesso": q(-pior["saldo"] - limite),
                "data_pior": pior["data"],
                "numeros_excesso": q(sum((-x["saldo"] - limite for x in dias_ex),
                                         Decimal("0"))),
            }

    return {
        "saldo_inicial": q(saldo_inicial), "limite": limite,
        "apuracoes": apuracoes, "periodos_taxa": periodos_taxa,
        "por_natureza": enc_por_natureza, "juros_lancados": q(juros_lancados),
        "taxa_media_apurada": taxa_media_apurada,
        "aderencia": aderencia, "melhor_criterio": melhor,
        "efeito_capitalizacao": efeito_capitalizacao,
        "juros_composto": comp["juros_total"], "juros_simples": simp["juros_total"],
        "cenarios": cenarios, "excesso": excesso,
        "reconstruido": reconstruido, "cobrado": q(cobrado) if cobrado is not None else None,
        "residuo": residuo, "timeline": base["timeline"],
        "numeros_total": q(sum((p["numeros"] for p in periodos_taxa), Decimal("0"))),
        "dias_devedores": sum(p["dias_devedores"] for p in periodos_taxa),
    }


# --------------------------------------------------------------------------
# Relatorio
# --------------------------------------------------------------------------

def relatorio(r, mostrar_dias=False):
    L = []
    a = L.append
    a("=" * 74)
    a("RECONSTRUCAO ANALITICA — CREDITO ROTATIVO EM CONTA CORRENTE")
    a("=" * 74)
    a("")
    a("--- NUMEROS DEVEDORES (metodo hamburgues) " + "-" * 32)
    a(f"  {'APURACAO':<12}{'DIAS DEV':>10}{'NUMEROS':>18}{'JUROS LANC':>15}{'TAXA':>13}")
    for p in r["periodos_taxa"]:
        t = pct(p["taxa_apurada"]) + " a.m." if p["taxa_apurada"] else "—"
        a(f"  {p['data'].isoformat():<12}{p['dias_devedores']:>10}"
          f"{brl(p['numeros']):>18}{brl(p['juros_lancado']):>15}{t:>13}")
    a(f"  {'TOTAL':<12}{r['dias_devedores']:>10}{brl(r['numeros_total']):>18}"
      f"{brl(r['juros_lancados']):>15}")
    a("")
    a("  Numeros = soma dos saldos devedores de cada dia. Taxa apurada =")
    a("  juros lancados x 30 / numeros. E a taxa que a conta revela, nao a")
    a("  que o contrato declara: divergencia entre as duas e achado.")
    a("")
    a("--- CRITERIO EFETIVAMENTE PRATICADO (teste de aderencia) " + "-" * 17)
    a(f"  juros efetivamente lancados .......... {brl(r['juros_lancados']):>16}")
    for x in r["aderencia"]:
        rel = f"{x['relativa']:.2f}%" if x["relativa"] is not None else "—"
        marca = "  <<<" if x is r["melhor_criterio"] else ""
        a(f"  {x['criterio']:<22}{brl(x['juros']):>16}"
          f"{brl(x['diferenca']):>14}{rel:>10}{marca}")
    a("")
    m = r["melhor_criterio"]
    if m["relativa"] is not None and m["relativa"] < 2:
        a(f"  >> O criterio '{m['criterio']}' reproduz os lancamentos.")
        a("     A premissa de recalculo esta validada.")
    else:
        a("  >> NENHUM criterio reproduz os lancamentos com folga aceitavel.")
        a("     A taxa, o prazo ou a base estao errados, ou ha encargo nao")
        a("     declarado. NAO PROSSIGA sem investigar ou sem ressalva expressa.")
    a("")
    a("--- EFEITO DA CAPITALIZACAO " + "-" * 46)
    a(f"  juros com incorporacao mensal ........ {brl(r['juros_composto']):>16}")
    a(f"  juros sem incorporacao (hamburgues) .. {brl(r['juros_simples']):>16}")
    a(f"  EFEITO DA CAPITALIZACAO .............. {brl(r['efeito_capitalizacao']):>16}")
    a("")
    a("  Mesma taxa nos dois. A diferenca e so a incorporacao dos juros ao")
    a("  saldo. Isola o que se discute como anatocismo, sem contaminar com")
    a("  discussao de taxa.")
    a("")
    if r["cenarios"]:
        a("--- CENARIOS DE RECALCULO " + "-" * 48)
        a(f"  {'CENARIO':<38}{'TAXA':>11}{'JUROS':>13}{'DIFERENCA':>13}")
        for c in r["cenarios"]:
            t = pct(c["taxa"], 3) if c["taxa"] is not None else "—"
            a(f"  {c['nome'][:38]:<38}{t:>11}{brl(c['juros']):>13}"
              f"{brl(c['diferenca']):>13}")
        a("")
        a("  Diferenca = juros lancados menos juros do cenario. E hipotese de")
        a("  recalculo, nao conclusao: a escolha do criterio cabe ao Juizo.")
        a("")
    if r["excesso"]:
        e = r["excesso"]
        a("--- EXCESSO SOBRE O LIMITE " + "-" * 47)
        a(f"  limite contratado .................... {brl(r['limite']):>16}")
        a(f"  dias acima do limite ................. {e['dias']:>16}")
        a(f"  maior excesso ({e['data_pior'].isoformat()}) ......... {brl(e['maior_excesso']):>16}")
        a(f"  numeros do excesso ................... {brl(e['numeros_excesso']):>16}")
        a("  >> Verifique se houve taxa diferenciada sobre o excedente.")
        a("")
    if mostrar_dias:
        a("--- TIMELINE DIARIA " + "-" * 54)
        for x in r["timeline"]:
            if x["saldo"] < 0:
                a(f"  {x['data'].isoformat()}  saldo {brl(x['saldo']):>16}")
        a("")
    a("--- PROVA REAL " + "-" * 59)
    a(f"  saldo inicial ........................ {brl(r['saldo_inicial']):>16}")
    a(f"  (+/-) movimentos e encargos .......... "
      f"{brl(r['reconstruido'] - r['saldo_inicial']):>16}")
    a(f"  (=) reconstruido ..................... {brl(r['reconstruido']):>16}")
    if r["cobrado"] is not None:
        a(f"  saldo cobrado pela instituicao ....... {brl(r['cobrado']):>16}")
        a(f"  RESIDUO .............................. {brl(r['residuo']):>16}")
        if r["residuo"] == 0:
            a("  >> FECHA SEM RESIDUO. Prova real aprovada.")
        else:
            a("  >> NAO FECHA. Ha movimento omitido, duplicado ou mal lancado.")
            a("  >> NAO PROSSIGA sem investigar ou sem registrar ressalva expressa.")
    else:
        a("  >> saldo_final_cobrado nao informado: prova real NAO executada.")
        a("  >> Registre a ausencia como limitacao expressa do parecer.")
    a("=" * 74)
    return "\n".join(L)


# --------------------------------------------------------------------------
# Autoteste
#
#   1. Ancora fechada — saldo devedor constante, conferivel a mao. Isola o
#      efeito da capitalizacao num numero redondo.
#   2. Caso sintetico — regressao. NAO e caso real conferido contra extrato.
#   3. Prova real negativa — precisa reprovar um saldo final adulterado.
# --------------------------------------------------------------------------

ANCORA = {
    # Saque de 1.000 em 01/01/2024, sem outro movimento.
    # Periodo 1: 01/01 a 30/01 = 30 dias devedores a -1.000 => numeros 30.000.
    #            Juros a 10% a.m. = 30.000 x 0,10 / 30 = 100,00.
    # Periodo 2: 31/01 a 29/02 = 30 dias (jan tem 31 dias, fev/2024 tem 29).
    #            Sem incorporacao, saldo segue -1.000 => juros 100,00.
    #            Com incorporacao, saldo vai a -1.100 => juros 110,00.
    # Simples 200,00. Composto 210,00. Efeito da capitalizacao 10,00.
    "saldo_inicial": 0,
    "limite": 5000,
    "taxa_contratada_mes": 0.10,
    "movimentos": [{"data": "2024-01-01", "hist": "saque", "valor": -1000.00}],
    "encargos_lancados": [
        {"data": "2024-01-30", "natureza": "juros_remuneratorios", "valor": 100.00},
        {"data": "2024-02-29", "natureza": "juros_remuneratorios", "valor": 110.00},
    ],
    "saldo_final_cobrado": -1210.00,
}

# Caso sintetico: os juros foram DERIVADOS do criterio de incorporacao mensal
# a 8% a.m., para que a conta seja internamente coerente, como e um extrato
# real. Nao e caso real conferido contra documento.
CASO_TESTE = {
    "caso": {"instituicao": "sintetico", "produto": "cheque_especial",
             "regime": "SFN", "titular": "PF"},
    "saldo_inicial": 0,
    "limite": 8000.00,
    "taxa_contratada_mes": 0.08,
    "movimentos": [
        {"data": "2024-03-05", "hist": "saque", "valor": -6000.00},
        {"data": "2024-03-20", "hist": "deposito", "valor": 2000.00},
        {"data": "2024-04-10", "hist": "debito", "valor": -5000.00},
        {"data": "2024-04-25", "hist": "deposito", "valor": 1500.00},
    ],
    "encargos_lancados": [
        {"data": "2024-03-31", "natureza": "juros_remuneratorios", "valor": 368.00},
        {"data": "2024-03-31", "natureza": "iof", "valor": 22.10},
        {"data": "2024-04-30", "natureza": "juros_remuneratorios", "valor": 607.21},
        {"data": "2024-04-30", "natureza": "tarifa", "valor": 30.00},
    ],
    "cenarios": {"taxa_media_bacen_mes": 0.0612},
    "saldo_final_cobrado": -8527.31,
}


def _ancora():
    falhas = []
    r = apurar(ANCORA)
    if r["juros_simples"] != Decimal("200.00"):
        falhas.append(f"  ancora simples: esperado 200.00, obtido {r['juros_simples']}")
    if r["juros_composto"] != Decimal("210.00"):
        falhas.append(f"  ancora composto: esperado 210.00, obtido {r['juros_composto']}")
    if r["efeito_capitalizacao"] != Decimal("10.00"):
        falhas.append(f"  ancora efeito: esperado 10.00, obtido {r['efeito_capitalizacao']}")
    if r["melhor_criterio"]["criterio"] != "mensal_composto":
        falhas.append(f"  ancora aderencia: esperado mensal_composto, "
                      f"obtido {r['melhor_criterio']['criterio']}")
    p0 = r["periodos_taxa"][0]
    if p0["numeros"] != Decimal("30000.00") or p0["dias_devedores"] != 30:
        falhas.append(f"  ancora numeros: obtido {p0['numeros']} em "
                      f"{p0['dias_devedores']} dias")
    if abs(p0["taxa_apurada"] - Decimal("0.10")) > Decimal("0.0001"):
        falhas.append(f"  ancora taxa apurada: obtido {p0['taxa_apurada']}")
    if r["residuo"] != 0:
        falhas.append(f"  ancora prova real: residuo {r['residuo']}")
    return falhas


def autoteste():
    falhas = _ancora()
    if falhas:
        print("AUTOTESTE FALHOU na ancora fechada:")
        print("\n".join(falhas))
        return 1

    r = apurar(CASO_TESTE)
    print(relatorio(r))
    print()

    if r["residuo"] != 0:
        falhas.append(f"  caso de referencia nao fecha: residuo {r['residuo']}")
    if r["efeito_capitalizacao"] <= 0:
        falhas.append("  efeito da capitalizacao deveria ser positivo")
    if r["juros_lancados"] != Decimal("975.21"):
        falhas.append(f"  juros lancados: obtido {r['juros_lancados']}")
    # o caso foi construido sob incorporacao mensal: a aderencia tem de apontar
    # esse criterio e zerar. Se apontar outro, o motor mudou de comportamento.
    if r["melhor_criterio"]["criterio"] != "mensal_composto":
        falhas.append(f"  aderencia: obtido {r['melhor_criterio']['criterio']}")
    if r["melhor_criterio"]["diferenca"] != 0:
        falhas.append(f"  aderencia nao zerou: {r['melhor_criterio']['diferenca']}")
    if r["efeito_capitalizacao"] != Decimal("29.44"):
        falhas.append(f"  efeito capitalizacao: obtido {r['efeito_capitalizacao']}")
    if r["excesso"] is None or r["excesso"]["dias"] == 0:
        falhas.append("  deveria acusar dias acima do limite")

    # a prova real precisa REPROVAR um saldo final adulterado
    ruim = json.loads(json.dumps(CASO_TESTE))
    ruim["saldo_final_cobrado"] = -99999.00
    if apurar(ruim)["residuo"] == 0:
        falhas.append("  prova real aceitou saldo final adulterado")

    if falhas:
        print("AUTOTESTE FALHOU:")
        print("\n".join(falhas))
        return 1
    print("AUTOTESTE OK — ancora fechada, regressao e prova real negativa.")
    return 0


def main():
    if "--autoteste" in sys.argv:
        sys.exit(autoteste())
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    with open(sys.argv[1], encoding="utf-8") as fh:
        caso = json.load(fh)
    print(relatorio(apurar(caso), mostrar_dias="--dias" in sys.argv))


if __name__ == "__main__":
    main()
