#!/usr/bin/env python3
"""
calcular_valores_consumo.py — Cálculo determinístico de valores consumeristas.

Skill: dr-claudio-consumidor-core/calcular-valores-consumo (Passo 4 — Camada 3).

Calcula:
  - Repetição do indébito, simples ou em dobro (CDC art. 42 §único +
    EAREsp 676.608/RS, Corte Especial STJ — modulação 30/03/2021).
  - Correção monetária simplificada (percentual acumulado do índice é
    INPUT do usuário — o script NUNCA embute valor de IPCA/INPC).
  - Juros: taxa legal da Lei 14.905/2024 (percentual acumulado é INPUT)
    ou 1% a.m. simples (fatos anteriores a ago/2024).
  - Banda de dano moral por sub-nicho (parâmetros STJ — o script devolve
    a banda; a calibragem fina é decisão do advogado/LLM).
  - Valor da causa consolidado + decisão JEC × Justiça Comum (40 SM —
    o valor do salário mínimo vigente é INPUT do usuário).

Entrada: argumentos CLI (ver scripts/README.md).
Saída:   JSON em stdout.
Códigos de saída: 0 sucesso | 1 argumentos inválidos | 4 erro interno.

Somente stdlib. Determinístico: mesma entrada => mesma saída.
"""

import argparse
import json
import sys
from datetime import date

# ---------------------------------------------------------------------------
# Parâmetros de dano moral por sub-nicho (banda STJ consolidada — ver SKILL.md
# §2 Passo 4). São PARÂMETROS de referência, não decisão: a calibragem fina
# (vulnerabilidade, reincidência, Súmula 385 etc.) fica fora do script.
# ---------------------------------------------------------------------------
BANDAS_DANO_MORAL = {
    "negativacao": {
        "faixa_min": 5000.00, "mediana": 10000.00, "faixa_max": 20000.00,
        "descricao": "Negativação indevida (cadastros restritivos)",
        "fundamento": "Súmula 385 + Tema 922 STJ — pondera se preexiste registro",
    },
    "saude": {
        "faixa_min": 5000.00, "mediana": 8000.00, "faixa_max": 15000.00,
        "descricao": "Negativa cobertura saúde — eletiva",
        "fundamento": "Jurisprudência STJ — quadro clínico + duração",
    },
    "saude-urgencia": {
        "faixa_min": 10000.00, "mediana": 18000.00, "faixa_max": 30000.00,
        "descricao": "Negativa cobertura saúde — urgência/oncologia",
        "fundamento": "Lei 9.656 art. 35-C",
    },
    "saude-descredenciamento": {
        "faixa_min": 3000.00, "mediana": 5000.00, "faixa_max": 10000.00,
        "descricao": "Plano de saúde — descredenciamento",
        "fundamento": "Jurisprudência STJ + normas ANS (verificar numeração)",
    },
    "telecom": {
        "faixa_min": 5000.00, "mediana": 8000.00, "faixa_max": 15000.00,
        "descricao": "Telecom — corte indevido de serviço essencial",
        "fundamento": "Súmula 412 STJ",
    },
    "cobranca-vexatoria": {
        "faixa_min": 3000.00, "mediana": 5000.00, "faixa_max": 10000.00,
        "descricao": "Cobrança vexatória recorrente",
        "fundamento": "Jurisprudência STJ — pondera quantidade de contatos",
    },
    "aereo": {
        "faixa_min": 3000.00, "mediana": 6000.00, "faixa_max": 10000.00,
        "descricao": "Aéreo — overbooking",
        "fundamento": "Jurisprudência STJ (verificar numeração de eventual tema)",
    },
    "aereo-atraso-ate-4h": {
        "faixa_min": 1500.00, "mediana": 3000.00, "faixa_max": 5000.00,
        "descricao": "Aéreo — atraso/cancelamento até 4h",
        "fundamento": "Jurisprudência consolidada STJ — mero dissabor abaixo",
    },
    "aereo-atraso-mais-4h": {
        "faixa_min": 4000.00, "mediana": 7000.00, "faixa_max": 12000.00,
        "descricao": "Aéreo — atraso/cancelamento >4h",
        "fundamento": "Res. 400 Anac",
    },
    "aereo-extravio-bagagem": {
        "faixa_min": 3000.00, "mediana": 5000.00, "faixa_max": 8000.00,
        "descricao": "Aéreo — extravio de bagagem",
        "fundamento": "Doméstico: CDC; internacional: Convenção de Montreal (Tema 210 STF)",
    },
    "bancario-fraude": {
        "faixa_min": 5000.00, "mediana": 8000.00, "faixa_max": 15000.00,
        "descricao": "Bancário — fraude com restituição parcial",
        "fundamento": "Súmula 479 STJ",
    },
    "bancario-cheque": {
        "faixa_min": 5000.00, "mediana": 7500.00, "faixa_max": 12000.00,
        "descricao": "Bancário — devolução de cheque por culpa do banco",
        "fundamento": "Súmula 388 STJ",
    },
    "bancario-desconto-conta-salario": {
        "faixa_min": 5000.00, "mediana": 8000.00, "faixa_max": 15000.00,
        "descricao": "Bancário — desconto indevido em conta-salário",
        "fundamento": "Tema 1.085 STJ",
    },
    "ecommerce-nao-entrega": {
        "faixa_min": 2000.00, "mediana": 4000.00, "faixa_max": 8000.00,
        "descricao": "E-commerce — não-entrega",
        "fundamento": "Pondera valor do produto + tempo",
    },
    "ecommerce-vicio": {
        "faixa_min": 3000.00, "mediana": 5000.00, "faixa_max": 10000.00,
        "descricao": "E-commerce — vício do produto + recusa de troca",
        "fundamento": "CDC art. 18",
    },
    "energia-corte": {
        "faixa_min": 5000.00, "mediana": 8000.00, "faixa_max": 15000.00,
        "descricao": "Concessionária de energia — corte indevido",
        "fundamento": "Súmula 412 STJ",
    },
}

PLEITOS_VALIDOS = {"repeticao", "declaratoria", "dano-moral", "obrigacao-fazer"}


def erro(msg, codigo=1):
    """Encerra com mensagem clara em JSON (sem traceback cru)."""
    print(json.dumps({"erro": msg}, ensure_ascii=False, indent=2))
    sys.exit(codigo)


def parse_data(valor, nome_arg):
    """Aceita DD/MM/AAAA ou DD-MM-AAAA."""
    normalizado = valor.replace("-", "/").strip()
    partes = normalizado.split("/")
    if len(partes) != 3:
        erro(f"{nome_arg}: data inválida '{valor}'. Use DD/MM/AAAA.")
    try:
        dia, mes, ano = (int(p) for p in partes)
        return date(ano, mes, dia)
    except ValueError:
        erro(f"{nome_arg}: data inválida '{valor}'. Use DD/MM/AAAA.")


def parse_bool(valor, nome_arg):
    v = valor.strip().lower()
    if v in ("true", "sim", "1"):
        return True
    if v in ("false", "nao", "não", "0"):
        return False
    erro(f"{nome_arg}: valor inválido '{valor}'. Use true ou false.")


def meses_completos(inicio, fim):
    """Meses completos entre duas datas (pra juros de 1% a.m. simples)."""
    meses = (fim.year - inicio.year) * 12 + (fim.month - inicio.month)
    if fim.day < inicio.day:
        meses -= 1
    return max(meses, 0)


def r2(x):
    return round(x + 1e-9, 2)


def montar_parser():
    p = argparse.ArgumentParser(
        description="Cálculo determinístico de valores consumeristas "
                    "(repetição dobrada, correção, juros, dano moral, valor da causa).",
        add_help=True,
    )
    p.add_argument("--tipo-pleito", required=True,
                   help="Lista separada por vírgula: repeticao,declaratoria,dano-moral,obrigacao-fazer")
    p.add_argument("--valor-cobrado", type=float, default=0.0,
                   help="Total cobrado indevidamente (R$)")
    p.add_argument("--valor-pago", type=float, default=0.0,
                   help="Total efetivamente pago indevidamente (R$) — base da repetição")
    p.add_argument("--data-pagamento", help="DD/MM/AAAA (data média, se vários pagamentos)")
    p.add_argument("--data-atualizacao", help="DD/MM/AAAA")
    p.add_argument("--repeticao-dobrada-aplicavel", default="false",
                   help="true|false — EAREsp 676.608/RS (fato pós 30/03/2021, sem engano justificável)")
    p.add_argument("--tipo-dano-moral", default=None,
                   help="Sub-nicho: " + "|".join(sorted(BANDAS_DANO_MORAL)) + "|outro")
    p.add_argument("--indice", default="IPCA", choices=["IPCA", "INPC"],
                   help="Índice de correção (default IPCA — Lei 14.905/2024)")
    p.add_argument("--correcao-acumulada-percent", type=float, default=None,
                   help="Percentual ACUMULADO do índice no período (ex.: 6.8). "
                        "INPUT obrigatório pra corrigir — o script não embute índice.")
    p.add_argument("--juros", default="taxa-legal-14905",
                   choices=["taxa-legal-14905", "1aoMes"],
                   help="Regime de juros (default taxa-legal-14905 — CC art. 406, Lei 14.905/2024)")
    p.add_argument("--taxa-legal-acumulada-percent", type=float, default=None,
                   help="Percentual ACUMULADO da taxa legal (Selic − IPCA) no período. "
                        "INPUT do usuário quando --juros=taxa-legal-14905.")
    p.add_argument("--valor-declaratoria", type=float, default=None,
                   help="Valor a declarar inexigível (default: cobrado − pago)")
    p.add_argument("--valor-obrigacao", type=float, default=0.0,
                   help="Valor econômico da obrigação de fazer (compõe valor da causa)")
    p.add_argument("--salario-minimo", type=float, default=None,
                   help="Salário mínimo VIGENTE (R$) — INPUT pra decisão JEC (40 SM)")
    return p


def main():
    args = montar_parser().parse_args()

    pleitos = [p.strip() for p in args.tipo_pleito.split(",") if p.strip()]
    invalidos = [p for p in pleitos if p not in PLEITOS_VALIDOS]
    if not pleitos:
        erro("--tipo-pleito vazio. Informe ao menos um pleito.")
    if invalidos:
        erro(f"--tipo-pleito: pleito(s) inválido(s): {', '.join(invalidos)}. "
             f"Válidos: {', '.join(sorted(PLEITOS_VALIDOS))}.")

    dobrada = parse_bool(args.repeticao_dobrada_aplicavel, "--repeticao-dobrada-aplicavel")
    alertas = []
    notas = []
    saida = {
        "pleitos": pleitos,
        "parametros": {
            "indice_correcao": args.indice,
            "regime_juros": args.juros,
            "repeticao_dobrada_aplicavel": dobrada,
        },
    }

    # ------------------------------------------------------------------ repetição
    repeticao_atualizada = 0.0
    if "repeticao" in pleitos:
        if args.valor_pago <= 0:
            erro("Pleito 'repeticao' exige --valor-pago > 0 (só se repete o que foi pago).")
        if not args.data_pagamento or not args.data_atualizacao:
            erro("Pleito 'repeticao' exige --data-pagamento e --data-atualizacao.")
        dt_pag = parse_data(args.data_pagamento, "--data-pagamento")
        dt_atu = parse_data(args.data_atualizacao, "--data-atualizacao")
        if dt_atu < dt_pag:
            erro("--data-atualizacao anterior a --data-pagamento.")

        base = args.valor_pago
        principal = r2(base * 2) if dobrada else r2(base)
        if dobrada:
            notas.append("Repetição EM DOBRO — CDC art. 42 §único + EAREsp 676.608/RS "
                         "(Corte Especial STJ, fatos pós 30/03/2021).")
        else:
            notas.append("Repetição SIMPLES — dobra afastada (fato pré 30/03/2021 "
                         "ou engano justificável).")

        # Correção monetária simplificada — índice acumulado é INPUT.
        if args.correcao_acumulada_percent is not None:
            if args.correcao_acumulada_percent < 0:
                erro("--correcao-acumulada-percent não pode ser negativo.")
            corrigido = r2(principal * (1 + args.correcao_acumulada_percent / 100))
            notas.append(f"Correção pelo {args.indice} acumulado de "
                         f"{args.correcao_acumulada_percent}% (informado pelo usuário).")
        else:
            corrigido = principal
            alertas.append("Correção monetária NÃO aplicada — informe "
                           "--correcao-acumulada-percent com o acumulado do índice no período.")

        # Juros sobre o valor corrigido.
        if args.juros == "1aoMes":
            meses = meses_completos(dt_pag, dt_atu)
            juros = r2(corrigido * 0.01 * meses)
            notas.append(f"Juros simples de 1% a.m. × {meses} mês(es) completo(s) "
                         "(fatos anteriores a ago/2024 — CC art. 406, redação antiga).")
        else:
            if args.taxa_legal_acumulada_percent is not None:
                if args.taxa_legal_acumulada_percent < 0:
                    erro("--taxa-legal-acumulada-percent não pode ser negativo.")
                juros = r2(corrigido * args.taxa_legal_acumulada_percent / 100)
                notas.append(f"Juros pela taxa legal (Lei 14.905/2024 — Selic deduzida do "
                             f"{args.indice}): {args.taxa_legal_acumulada_percent}% acumulado "
                             "(informado pelo usuário).")
            else:
                juros = 0.0
                alertas.append("Juros NÃO aplicados — regime taxa-legal-14905 exige "
                               "--taxa-legal-acumulada-percent (acumulado no período).")

        repeticao_atualizada = r2(corrigido + juros)
        saida["repeticao"] = {
            "base_paga": r2(base),
            "em_dobro": dobrada,
            "principal": principal,
            "correcao_percentual_aplicada": args.correcao_acumulada_percent,
            "principal_corrigido": corrigido,
            "juros": juros,
            "total_atualizado": repeticao_atualizada,
            "periodo": {"data_pagamento": dt_pag.isoformat(),
                        "data_atualizacao": dt_atu.isoformat()},
        }

    # --------------------------------------------------------------- declaratória
    valor_declaratoria = 0.0
    if "declaratoria" in pleitos:
        if args.valor_declaratoria is not None:
            valor_declaratoria = args.valor_declaratoria
        else:
            valor_declaratoria = max(args.valor_cobrado - args.valor_pago, 0.0)
        if valor_declaratoria <= 0:
            alertas.append("Pleito declaratório sem valor: informe --valor-declaratoria "
                           "ou --valor-cobrado > --valor-pago.")
        saida["declaratoria"] = {"valor_a_declarar_inexigivel": r2(valor_declaratoria)}

    # ------------------------------------------------------------ obrigação de fazer
    valor_obrigacao = 0.0
    if "obrigacao-fazer" in pleitos:
        valor_obrigacao = args.valor_obrigacao
        if valor_obrigacao <= 0:
            alertas.append("Pleito de obrigação de fazer sem --valor-obrigacao: "
                           "o valor econômico da obrigação compõe o valor da causa.")
        saida["obrigacao_fazer"] = {"valor_estimado_obrigacao": r2(valor_obrigacao)}

    # ----------------------------------------------------------------- dano moral
    dm_mediana = 0.0
    if "dano-moral" in pleitos:
        if not args.tipo_dano_moral:
            erro("Pleito 'dano-moral' exige --tipo-dano-moral. "
                 "Opções: " + ", ".join(sorted(BANDAS_DANO_MORAL)) + ", outro.")
        tipo = args.tipo_dano_moral.strip().lower()
        if tipo == "outro":
            saida["dano_moral"] = {
                "tipo": "outro", "banda_stj": None,
                "cenarios": None,
                "nota": "Sub-nicho sem banda parametrizada — calibrar manualmente "
                        "com jurisprudência específica.",
            }
            alertas.append("Dano moral tipo 'outro': banda STJ não parametrizada — "
                           "valor da causa NÃO inclui dano moral automático.")
        elif tipo in BANDAS_DANO_MORAL:
            b = BANDAS_DANO_MORAL[tipo]
            dm_mediana = b["mediana"]
            saida["dano_moral"] = {
                "tipo": tipo,
                "descricao": b["descricao"],
                "fundamento": b["fundamento"],
                "banda_stj": {"minimo": b["faixa_min"], "mediana": b["mediana"],
                              "maximo": b["faixa_max"]},
                "cenarios": [
                    {"cenario": "minimo", "valor": b["faixa_min"],
                     "justificativa": "Piso da banda STJ — atenuantes presentes"},
                    {"cenario": "medio", "valor": b["mediana"],
                     "justificativa": "Mediana STJ — caso típico"},
                    {"cenario": "maximo", "valor": b["faixa_max"],
                     "justificativa": "Teto da banda STJ — agravantes robustos"},
                ],
                "nota_calibragem": "Calibragem fina (vulnerabilidade agravada, reincidência, "
                                   "Súmula 385, resolução parcial) é decisão do advogado — "
                                   "ver tabela de ajustes no SKILL.md.",
            }
        else:
            erro(f"--tipo-dano-moral inválido: '{args.tipo_dano_moral}'. "
                 "Opções: " + ", ".join(sorted(BANDAS_DANO_MORAL)) + ", outro.")

    # -------------------------------------------------------------- valor da causa
    valor_causa = r2(repeticao_atualizada + valor_declaratoria + valor_obrigacao + dm_mediana)
    saida["valor_da_causa"] = {
        "composicao": {
            "repeticao_atualizada": r2(repeticao_atualizada),
            "declaratoria": r2(valor_declaratoria),
            "obrigacao_fazer": r2(valor_obrigacao),
            "dano_moral_mediana_stj": r2(dm_mediana),
        },
        "total": valor_causa,
        "nota": "Dano moral computado pela mediana STJ — ajustar conforme cenário pleiteado.",
    }

    # -------------------------------------------------------- JEC × Justiça Comum
    if args.salario_minimo is not None:
        if args.salario_minimo <= 0:
            erro("--salario-minimo deve ser > 0.")
        teto_jec = r2(args.salario_minimo * 40)
        teto_sem_advogado = r2(args.salario_minimo * 20)
        cabe_jec = valor_causa <= teto_jec
        saida["competencia"] = {
            "salario_minimo_informado": args.salario_minimo,
            "teto_jec_40sm": teto_jec,
            "teto_dispensa_advogado_20sm": teto_sem_advogado,
            "decisao": "JEC" if cabe_jec else "Justiça Comum",
            "dispensa_advogado": bool(cabe_jec and valor_causa <= teto_sem_advogado),
            "fundamento": "Lei 9.099/95 art. 3º (40 SM) e art. 9º (20 SM sem advogado)",
        }
        if not cabe_jec:
            alertas.append(f"Valor da causa (R$ {valor_causa:.2f}) > 40 SM "
                           f"(R$ {teto_jec:.2f}) — Justiça Comum obrigatória.")
    else:
        alertas.append("Decisão JEC × Justiça Comum não realizada — informe "
                       "--salario-minimo (valor vigente no ano do ajuizamento).")

    saida["notas"] = notas
    saida["alertas"] = alertas
    print(json.dumps(saida, ensure_ascii=False, indent=2))
    sys.exit(0)


if __name__ == "__main__":
    try:
        main()
    except SystemExit:
        raise
    except Exception as exc:  # noqa: BLE001 — nunca vazar traceback cru
        print(json.dumps({"erro": f"Erro interno: {exc}"}, ensure_ascii=False))
        sys.exit(4)
