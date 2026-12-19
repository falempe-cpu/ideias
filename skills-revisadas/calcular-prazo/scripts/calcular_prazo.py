#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
calcular_prazo.py — Cálculo determinístico de prazos processuais brasileiros.

Calcula a data fatal de um prazo processual a partir da data de intimação ou
publicação, aplicando as regras do CPC/2015:

- Início da contagem no primeiro dia útil seguinte à intimação (art. 224 §3º).
- Contagem em dias úteis exclui sábados, domingos e feriados (art. 219).
- Recesso forense de 20/dez a 20/jan suspende os prazos (art. 220), salvo
  quando o prazo corre no recesso (ex.: prazos criminais) — use --sem-recesso.
- Se o vencimento cair em dia não útil, prorroga para o próximo dia útil
  (art. 224 §1º).

Feriados nacionais fixos e móveis (Carnaval, Sexta-feira Santa, Corpus
Christi — Páscoa pelo algoritmo de Gauss/computus) são calculados
internamente. Feriados estaduais e municipais NÃO são conhecidos pelo
script: o advogado deve informá-los via --feriados (arquivo JSON com lista
de datas DD-MM-AAAA).

Uso:
    python3 calcular_prazo.py --intimacao 03-06-2026 --prazo-dias 15
    python3 calcular_prazo.py --intimacao 15-12-2026 --prazo-dias 15 --tipo uteis
    python3 calcular_prazo.py --intimacao 10-11-2026 --prazo-dias 15 \\
        --feriados feriados_locais.json
    python3 calcular_prazo.py --intimacao 18-12-2026 --prazo-dias 5 --sem-recesso

Saída: JSON em stdout com data_inicio_contagem, data_fatal,
prazo_interno_sugerido (3 dias úteis antes da data fatal), dias_contados
(lista auditável das datas contadas), feriados_considerados e avisos.

Erros: mensagem em stderr + exit code 1. Somente stdlib; sem acesso à rede.
"""

import argparse
import json
import sys
from datetime import date, timedelta

# Feriados estaduais/municipais devem vir via --feriados; os móveis abaixo
# são calculados internamente a partir da Páscoa (Gauss/computus).
FERIADOS_MOVEIS = (
    "FERIADOS_MOVEIS calculados; feriados estaduais/municipais "
    "devem vir via --feriados"
)

AVISO = (
    "Confira feriados locais e suspensões de expediente do tribunal — "
    "o script só conhece feriados nacionais; os locais devem ser "
    "informados via --feriados."
)

FERIADOS_NACIONAIS_FIXOS = {
    (1, 1): "Confraternização Universal",
    (21, 4): "Tiradentes",
    (1, 5): "Dia do Trabalho",
    (7, 9): "Independência do Brasil",
    (12, 10): "Nossa Senhora Aparecida",
    (2, 11): "Finados",
    (15, 11): "Proclamação da República",
    (20, 11): "Dia Nacional de Zumbi e da Consciência Negra",
    (25, 12): "Natal",
}

DIAS_SEMANA = [
    "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira",
    "sexta-feira", "sábado", "domingo",
]

# Limite de segurança contra laços infinitos (≈ 27 anos de calendário).
MAX_ITERACOES = 10000


def erro(mensagem):
    """Escreve mensagem de erro em stderr e encerra com código 1."""
    print(f"ERRO: {mensagem}", file=sys.stderr)
    sys.exit(1)


def parse_data(texto, contexto="data"):
    """Converte string DD-MM-AAAA em datetime.date. Aceita também DD/MM/AAAA."""
    normalizado = texto.strip().replace("/", "-")
    partes = normalizado.split("-")
    if len(partes) != 3:
        erro(f"{contexto} inválida: '{texto}'. Use o formato DD-MM-AAAA.")
    try:
        dia, mes, ano = int(partes[0]), int(partes[1]), int(partes[2])
        return date(ano, mes, dia)
    except ValueError:
        erro(f"{contexto} inválida: '{texto}'. Use o formato DD-MM-AAAA "
             "com uma data que exista no calendário.")


def formatar_data(d):
    """Formata datetime.date como DD-MM-AAAA."""
    return d.strftime("%d-%m-%Y")


def dia_semana(d):
    """Nome do dia da semana em português."""
    return DIAS_SEMANA[d.weekday()]


def calcular_pascoa(ano):
    """
    Domingo de Páscoa pelo algoritmo de Gauss/computus (calendário gregoriano,
    forma anônima/Meeus — válida para qualquer ano gregoriano).
    """
    a = ano % 19
    b = ano // 100
    c = ano % 100
    d = b // 4
    e = b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i = c // 4
    k = c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    mes = (h + l - 7 * m + 114) // 31
    dia = ((h + l - 7 * m + 114) % 31) + 1
    return date(ano, mes, dia)


def feriados_nacionais_do_ano(ano):
    """Dicionário {date: nome} com feriados nacionais fixos e móveis do ano."""
    feriados = {}
    for (dia, mes), nome in FERIADOS_NACIONAIS_FIXOS.items():
        feriados[date(ano, mes, dia)] = nome
    pascoa = calcular_pascoa(ano)
    feriados[pascoa - timedelta(days=48)] = "Carnaval (segunda-feira)"
    feriados[pascoa - timedelta(days=47)] = "Carnaval (terça-feira)"
    feriados[pascoa - timedelta(days=2)] = "Sexta-feira Santa"
    feriados[pascoa + timedelta(days=60)] = "Corpus Christi"
    return feriados


def carregar_feriados_locais(caminho):
    """
    Lê arquivo JSON com feriados locais (estaduais/municipais) fornecido
    pelo advogado. Aceita lista de strings DD-MM-AAAA ou lista de objetos
    {"data": "DD-MM-AAAA", "nome": "..."}. Devolve {date: nome}.
    """
    try:
        with open(caminho, encoding="utf-8") as arquivo:
            conteudo = json.load(arquivo)
    except FileNotFoundError:
        erro(f"arquivo de feriados não encontrado: {caminho}")
    except json.JSONDecodeError as exc:
        erro(f"arquivo de feriados não é JSON válido ({caminho}): {exc}")

    if not isinstance(conteudo, list):
        erro(f"arquivo de feriados deve conter uma lista JSON "
             f"de datas DD-MM-AAAA: {caminho}")

    feriados = {}
    for item in conteudo:
        if isinstance(item, str):
            data_item = parse_data(item, contexto="feriado local")
            feriados[data_item] = "Feriado local (informado via --feriados)"
        elif isinstance(item, dict) and "data" in item:
            data_item = parse_data(str(item["data"]), contexto="feriado local")
            nome = str(item.get("nome", "Feriado local")).strip() or "Feriado local"
            feriados[data_item] = f"{nome} (informado via --feriados)"
        else:
            erro(f"entrada inválida no arquivo de feriados: {item!r}. "
                 "Use strings 'DD-MM-AAAA' ou objetos "
                 '{"data": "DD-MM-AAAA", "nome": "..."}.')
    return feriados


class CalendarioForense:
    """Consulta de dias úteis, feriados e recesso forense (20/dez–20/jan)."""

    def __init__(self, feriados_locais=None, aplicar_recesso=True):
        self.feriados_locais = feriados_locais or {}
        self.aplicar_recesso = aplicar_recesso
        self._cache_nacionais = {}

    def feriado(self, d):
        """Nome do feriado na data, ou None."""
        if d.year not in self._cache_nacionais:
            self._cache_nacionais[d.year] = feriados_nacionais_do_ano(d.year)
        nome = self._cache_nacionais[d.year].get(d)
        if nome:
            return nome
        return self.feriados_locais.get(d)

    def em_recesso(self, d):
        """True se a data cai no recesso forense (20/dez a 20/jan, art. 220 CPC)."""
        if not self.aplicar_recesso:
            return False
        return (d.month == 12 and d.day >= 20) or (d.month == 1 and d.day <= 20)

    def dia_util(self, d):
        """Dia útil forense: não é fim de semana, feriado nem recesso."""
        if d.weekday() >= 5:
            return False
        if self.feriado(d) is not None:
            return False
        if self.em_recesso(d):
            return False
        return True

    def status(self, d):
        """Status legível da data (útil / sábado / domingo / feriado / recesso)."""
        if self.em_recesso(d):
            return "recesso forense (art. 220 CPC)"
        nome_feriado = self.feriado(d)
        if nome_feriado:
            return f"feriado: {nome_feriado}"
        if d.weekday() == 5:
            return "sábado"
        if d.weekday() == 6:
            return "domingo"
        return "útil"

    def proximo_dia_util(self, d):
        """Primeiro dia útil estritamente posterior à data."""
        atual = d
        for _ in range(MAX_ITERACOES):
            atual += timedelta(days=1)
            if self.dia_util(atual):
                return atual
        erro("não foi possível encontrar dia útil no horizonte de cálculo.")

    def retroceder_dias_uteis(self, d, quantidade):
        """Recua a quantidade de dias úteis a partir da data (exclusive)."""
        atual = d
        contados = 0
        for _ in range(MAX_ITERACOES):
            atual -= timedelta(days=1)
            if self.dia_util(atual):
                contados += 1
                if contados == quantidade:
                    return atual
        erro("não foi possível retroceder dias úteis no horizonte de cálculo.")


def contar_prazo(calendario, intimacao, prazo_dias, tipo):
    """
    Conta o prazo e devolve (data_inicio, data_fatal, dias_contados, prorrogado).

    - Dias úteis: conta apenas dias úteis forenses (art. 219 CPC).
    - Dias corridos: conta todo dia de calendário, mas o recesso suspende a
      contagem (art. 220 CPC) salvo quando desativado; vencimento em dia não
      útil prorroga para o próximo útil (art. 224 §1º).
    """
    data_inicio = calendario.proximo_dia_util(intimacao)
    dias_contados = []
    contagem = 0
    atual = data_inicio
    ultimo_contado = None

    for _ in range(MAX_ITERACOES):
        if tipo == "uteis":
            conta = calendario.dia_util(atual)
        else:  # corridos: recesso suspende; fins de semana e feriados contam
            conta = not calendario.em_recesso(atual)
        if conta:
            contagem += 1
            dias_contados.append({
                "n": contagem,
                "data": formatar_data(atual),
                "dia_semana": dia_semana(atual),
            })
            ultimo_contado = atual
            if contagem == prazo_dias:
                break
        atual += timedelta(days=1)
    else:
        erro("prazo excede o horizonte máximo de cálculo do script.")

    # Vencimento em dia não útil prorroga para o próximo útil (art. 224 §1º).
    prorrogado = False
    data_fatal = ultimo_contado
    if not calendario.dia_util(data_fatal):
        data_fatal = calendario.proximo_dia_util(data_fatal)
        prorrogado = True

    return data_inicio, data_fatal, dias_contados, prorrogado


def feriados_no_periodo(calendario, inicio, fim):
    """Lista de feriados (nacionais + locais) entre duas datas, inclusive."""
    encontrados = []
    atual = inicio
    while atual <= fim:
        nome = calendario.feriado(atual)
        if nome:
            encontrados.append({
                "data": formatar_data(atual),
                "dia_semana": dia_semana(atual),
                "nome": nome,
            })
        atual += timedelta(days=1)
    return encontrados


def main():
    parser = argparse.ArgumentParser(
        description="Calcula data fatal de prazo processual brasileiro "
                    "(CPC/2015). Saída em JSON.",
    )
    parser.add_argument(
        "--intimacao", required=True, metavar="DD-MM-AAAA",
        help="Data da publicação/intimação (termo inicial antes da exclusão "
             "do dia do começo).",
    )
    parser.add_argument(
        "--prazo-dias", required=True, type=int, metavar="N",
        help="Quantidade de dias do prazo (ex.: 15 para contestação/apelação).",
    )
    parser.add_argument(
        "--tipo", choices=["uteis", "corridos"], default="uteis",
        help="Contagem em dias úteis (default, art. 219 CPC) ou corridos.",
    )
    parser.add_argument(
        "--feriados", metavar="ARQUIVO.json",
        help="Arquivo JSON com lista de feriados locais "
             "(estaduais/municipais) em DD-MM-AAAA.",
    )
    parser.add_argument(
        "--sem-recesso", action="store_true",
        help="Não aplica a suspensão do recesso forense 20/dez–20/jan "
             "(ex.: prazos criminais).",
    )
    args = parser.parse_args()

    if args.prazo_dias < 1:
        erro(f"--prazo-dias deve ser um inteiro positivo (recebido: "
             f"{args.prazo_dias}).")

    intimacao = parse_data(args.intimacao, contexto="data de intimação")
    feriados_locais = (
        carregar_feriados_locais(args.feriados) if args.feriados else {}
    )

    calendario = CalendarioForense(
        feriados_locais=feriados_locais,
        aplicar_recesso=not args.sem_recesso,
    )

    data_inicio, data_fatal, dias_contados, prorrogado = contar_prazo(
        calendario, intimacao, args.prazo_dias, args.tipo,
    )

    prazo_interno = calendario.retroceder_dias_uteis(data_fatal, 3)

    notas = [
        "Início da contagem no primeiro dia útil seguinte à intimação "
        "(CPC art. 224 §3º); excluído o dia do começo, incluído o do "
        "vencimento (CPC art. 224).",
        FERIADOS_MOVEIS,
    ]
    if args.tipo == "uteis":
        notas.append("Contagem em dias úteis — sábados, domingos e feriados "
                     "excluídos (CPC art. 219).")
    else:
        notas.append("Contagem em dias corridos — sábados, domingos e "
                     "feriados contam; vencimento em dia não útil prorroga "
                     "(CPC art. 224 §1º).")
    if args.sem_recesso:
        notas.append("Recesso forense NÃO aplicado (--sem-recesso): o prazo "
                     "corre normalmente entre 20/12 e 20/01.")
    else:
        recesso_atravessa = any(
            calendario.em_recesso(intimacao + timedelta(days=n))
            for n in range((data_fatal - intimacao).days + 1)
        )
        if recesso_atravessa:
            notas.append("Período atravessa o recesso forense (20/12 a "
                         "20/01) — contagem suspensa nesse intervalo "
                         "(CPC art. 220).")
    if prorrogado:
        notas.append("Vencimento caiu em dia não útil — prorrogado para o "
                     "primeiro dia útil seguinte (CPC art. 224 §1º).")

    resultado = {
        "data_intimacao": formatar_data(intimacao),
        "tipo_contagem": args.tipo,
        "prazo_dias": args.prazo_dias,
        "recesso_aplicado": not args.sem_recesso,
        "data_inicio_contagem": formatar_data(data_inicio),
        "data_fatal": formatar_data(data_fatal),
        "dia_semana_fatal": dia_semana(data_fatal),
        "prazo_interno_sugerido": formatar_data(prazo_interno),
        "dias_contados": dias_contados,
        "feriados_considerados": feriados_no_periodo(
            calendario, intimacao, data_fatal,
        ),
        "notas": notas,
        "aviso": AVISO,
    }

    print(json.dumps(resultado, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
