#!/usr/bin/env python3
"""
Triagem de quesitos antes do protocolo.

Sinaliza os defeitos que fazem um quesito voltar sem resposta util: pergunta
juridica dirigida ao perito, quesito composto, formulacao sugestiva, pedido de
opiniao pessoal e ausencia de delimitacao documental ou temporal.

E TRIAGEM HEURISTICA, NAO VEREDITO. O script le padroes de texto, nao entende
o caso. Todo apontamento precisa de conferencia humana, e a ausencia de
apontamento nao atesta que o quesito presta.

Uso:
    python3 revisar_quesitos.py quesitos.txt      # um quesito por linha
    python3 revisar_quesitos.py quesitos.json     # {"quesitos": [...]}
    python3 revisar_quesitos.py --autoteste

Saida: apontamentos por quesito, com severidade, e um resumo ao final.
"""

import json
import re
import sys
import textwrap
import unicodedata

GRAVE, ATENCAO, NOTA = "GRAVE", "ATENCAO", "NOTA"

# Pergunta juridica: excede a funcao do perito (CPC art. 473, par. 2) e pode
# ser indeferida como impertinente (CPC art. 470, I). E o defeito mais comum
# e o mais caro: consome um quesito e nao produz nada.
JURIDICO = [
    "abusiv", "ilegal", "ilicit", "nulidade", "e nulo", "sao nulas",
    "tem direito", "faz jus", "deve ser condenad", "e devida indeniza",
    "e licito", "e legal", "procedencia", "e procedente", "cabe repeticao",
    "dano moral", "onerosidade excessiva",
]
JURIDICO_BRANDO = ["boa-fe", "boa fe", "culpa", "responsabilidade", "vicio de consentimento"]

SUGESTIVO = [
    "nao e verdade que", "confirma que", "concorda que", "o senhor concorda",
    "nao e certo que", "e correto afirmar que",
]

OPINIAO = [
    "opiniao", "no seu entender", "o que o senhor acha", "voce acha",
    "julga o senhor", "na sua avaliacao pessoal",
]

COMPOSTO_MARCAS = [" bem como ", " e, ainda, ", "; e ", " e tambem "]

APURACAO = [
    "apurar", "apure", "informar", "informe", "esclarecer", "esclareca",
    "discriminar", "discrimine", "indicar", "indique", "demonstrar",
    "demonstre", "calcular", "calcule", "verificar", "verifique", "qual",
    "quais", "quanto", "existe", "houve", "consta",
]

ANCORA = [
    "periodo", "contrato", "fls", "documento", "extrato", "fatura", "anexo",
    "cedula", "id ", "clausula", "parcela", "vencimento", "data",
    "laudo", "item ", "quesito", "metodo", "lancamento", "autos",
]

# Um quesito sem ancora ainda presta se pedir um numero. Só a ausencia das
# duas coisas indica pergunta vaga — exigir as duas evita que o alerta dispare
# em metade dos quesitos bem escritos e acabe ignorado.
ALVO = [
    "valor", "taxa", "montante", "quanto", "quantos", "saldo", "encargo",
    "juros", "diferenca", "percentual", "soma", "total",
]

LIMITE_PALAVRAS = 60


def normalizar(s):
    s = unicodedata.normalize("NFKD", s.lower())
    return "".join(c for c in s if not unicodedata.combining(c))


def revisar(texto):
    """Devolve lista de (severidade, apontamento) para um quesito."""
    n = normalizar(texto)
    achados = []

    for termo in JURIDICO:
        if termo in n:
            achados.append((GRAVE,
                f"contem '{termo}': pergunta de direito. O perito apura, o Juizo "
                f"qualifica. Reescreva pedindo o fato ou o numero que sustenta a tese."))
            break
    else:
        for termo in JURIDICO_BRANDO:
            if termo in n:
                achados.append((ATENCAO,
                    f"contem '{termo}': verifique se a pergunta e tecnica ou juridica."))
                break

    if n.count("?") > 1:
        achados.append((GRAVE,
            "mais de uma pergunta no mesmo quesito. Quesito composto costuma "
            "voltar respondido pela metade ou 'prejudicado'. Divida."))
    else:
        for marca in COMPOSTO_MARCAS:
            if marca in n:
                achados.append((ATENCAO,
                    f"'{marca.strip()}' sugere quesito composto. Considere dividir."))
                break

    for termo in SUGESTIVO:
        if termo in n:
            achados.append((ATENCAO,
                f"formulacao sugestiva ('{termo}'). Quesito que induz a resposta "
                f"perde forca e pode ser indeferido. Pergunte em aberto."))
            break

    for termo in OPINIAO:
        if termo in n:
            achados.append((ATENCAO,
                f"pede opiniao ('{termo}'). Vedado ao perito emitir opiniao pessoal "
                f"que exceda o exame tecnico."))
            break

    palavras = len(n.split())
    if palavras > LIMITE_PALAVRAS:
        achados.append((ATENCAO,
            f"{palavras} palavras. Quesito longo dilui o objeto e abre espaco "
            f"para resposta evasiva."))

    if not any(v in n for v in APURACAO):
        achados.append((NOTA,
            "sem verbo de apuracao claro (apurar, informar, discriminar, "
            "calcular, qual, quanto). Confirme que ha pergunta."))

    if not any(a in n for a in ANCORA) and not any(a in n for a in ALVO):
        achados.append((NOTA,
            "sem ancora (periodo, documento, clausula) e sem alvo quantitativo "
            "(valor, taxa, montante). Quesito vago tende a voltar como "
            "'nao apuravel'."))

    return achados


def carregar(caminho):
    with open(caminho, encoding="utf-8") as fh:
        bruto = fh.read()
    if caminho.endswith(".json"):
        dados = json.loads(bruto)
        return dados["quesitos"] if isinstance(dados, dict) else dados
    quesitos = []
    for linha in bruto.splitlines():
        linha = re.sub(r"^\s*\d+[.)\-]?\s*", "", linha).strip()
        if linha:
            quesitos.append(linha)
    return quesitos


def relatorio(quesitos):
    L = []
    a = L.append
    a("=" * 72)
    a("TRIAGEM DE QUESITOS — heuristica, nao veredito")
    a("=" * 72)
    a("")
    total = {GRAVE: 0, ATENCAO: 0, NOTA: 0}
    limpos = 0
    for i, texto in enumerate(quesitos, 1):
        achados = revisar(texto)
        marca = "OK" if not achados else max(
            (s for s, _ in achados), key=lambda s: [NOTA, ATENCAO, GRAVE].index(s))
        a(f"[{i:>2}] {marca}")
        for linha in textwrap.wrap(texto, 68):
            a(f"     {linha}")
        if not achados:
            limpos += 1
        for sev, msg in achados:
            total[sev] += 1
            primeira = True
            for linha in textwrap.wrap(msg, 62):
                a(f"     {sev + ':' if primeira else '':<9}{linha}")
                primeira = False
        a("")
    a("-" * 72)
    a(f"  {len(quesitos)} quesitos | {total[GRAVE]} graves | "
      f"{total[ATENCAO]} atencao | {total[NOTA]} notas | {limpos} sem apontamento")
    a("")
    a("  'Sem apontamento' significa que nenhum padrao conhecido apareceu.")
    a("  Nao significa que o quesito e bom, nem que e util ao caso. Leia todos.")
    a("=" * 72)
    return "\n".join(L)


# --------------------------------------------------------------------------
# Autoteste: fixture com defeitos conhecidos e quesitos limpos conhecidos.
# Se um quesito limpo passar a acusar, ou um defeituoso deixar de acusar, a
# triagem regrediu.
# --------------------------------------------------------------------------

FIXTURE = [
    # (texto, severidade maxima esperada, trecho que deve aparecer no apontamento)
    ("Queira o perito informar se os encargos cobrados nas faturas do periodo "
     "de fevereiro a outubro de 2025 sao abusivos.", GRAVE, "abusiv"),
    ("Qual o valor dos juros remuneratorios lancados em cada fatura do periodo "
     "de fevereiro a outubro de 2025? E qual a taxa mensal correspondente?",
     GRAVE, "mais de uma pergunta"),
    ("Nao e verdade que a instituicao aplicou taxa superior a contratada no "
     "periodo apurado, conforme o contrato de fls. 45?", ATENCAO, "sugestiva"),
    ("Qual a opiniao do perito sobre a conduta da instituicao no contrato de "
     "fls. 45 durante o periodo apurado?", ATENCAO, "opiniao"),
    ("Discrimine o perito, fatura a fatura, no periodo de fevereiro a outubro "
     "de 2025, os valores lancados a titulo de juros remuneratorios, juros de "
     "mora, multa, IOF e tarifas.", None, None),
    ("Apure o perito, com base nos extratos juntados, a soma dos saldos "
     "devedores diarios de cada periodo de apuracao e a taxa mensal que dela "
     "resulta.", None, None),
]


def autoteste():
    falhas = []
    for texto, esperado, trecho in FIXTURE:
        achados = revisar(texto)
        sev = max((s for s, _ in achados), default=None,
                  key=lambda s: [NOTA, ATENCAO, GRAVE].index(s)) if achados else None
        graves = [m for s, m in achados if s == GRAVE]
        atencoes = [m for s, m in achados if s == ATENCAO]
        resumo = " | ".join(graves + atencoes)
        if esperado is None:
            if graves or atencoes:
                falhas.append(f"  falso positivo em '{texto[:45]}...': {resumo}")
        else:
            if sev != esperado and not (esperado == ATENCAO and sev == GRAVE):
                falhas.append(f"  esperado {esperado} em '{texto[:45]}...', obtido {sev}")
            elif trecho and normalizar(trecho) not in normalizar(resumo):
                falhas.append(f"  apontamento nao menciona '{trecho}' em "
                              f"'{texto[:45]}...': {resumo}")

    print(relatorio([t for t, _, _ in FIXTURE]))
    print()
    if falhas:
        print("AUTOTESTE FALHOU:")
        print("\n".join(falhas))
        return 1
    print("AUTOTESTE OK — defeitos conhecidos acusados, quesitos limpos preservados.")
    return 0


def main():
    if "--autoteste" in sys.argv:
        sys.exit(autoteste())
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    print(relatorio(carregar(sys.argv[1])))


if __name__ == "__main__":
    main()
