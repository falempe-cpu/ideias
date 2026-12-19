REFS = [
 ("anexo-a-modelos-por-tipo.md", "Anexo A. Tipos de despacho: modelos", "", [(333,572)]),
 ("anexo-b-contexto-ecp-tce-es.md", "Anexo B. Contexto institucional: ECP / TCE-ES", "", [(575,674)]),
 ("anexo-c-exemplo-antes-depois.md", "Anexo C. Exemplo: despacho de consulta a unidades, antes e depois", "", [(677,840)]),
 ("forma.md", "Forma do despacho", "Texto integral da seção \"Forma\" do SKILL.md original: linguagem, padrão TCE-ES, títulos, numeração, negrito, datas e números, documentos, fechamento.", [(149,183)]),
 ("ciclo-de-aprendizado.md", "Ciclo de revisão — Volta 2: entre despachos (aprendizado)", "Texto integral da Volta 2 do SKILL.md original. Leia quando Fábio corrigir um despacho entregue ou disser que um padrão está validado.", [(270,297)]),
]
TEMPLATE = '''---
name: despacho-administrativo
description: "Elabora, revisa, reestrutura e enxuga despachos administrativos (decisório, instrutório, de encaminhamento, devolução, ciência, pedido de informação, recomendação, exceção, consulta a unidades) com a arquitetura Demanda, Questão, Contexto, Critério, Análise e Encaminhamento, cuidando de competência decisória e tramitação no TCE-ES/ECP. Use quando Fábio disser 'faz um despacho encaminhando…', 'revisa esse despacho', 'enxuga esse despacho', 'responde esse processo' ou 'devolve pedindo complementação'. Não use para petição ou requerimento dirigido ao Presidente ou a outra autoridade pedindo algo (use peticao-administrativa), para parecer ou nota técnica (use redigir-parecer), nem para a camada visual, que só entra com o comando 'use visual law' (use visual-law depois desta)."
---

{{6-148}}

## Forma (resumo)

Frases de 15 a 25 palavras, ordem direta, voz ativa, um nome por conceito, sem burocratês. Padrão TCE-ES: Arial, sem travessão, registro formal e natural; se o documento chegou com modelo, o modelo prevalece. Despacho de até uma página não leva títulos; acima disso, títulos informativos que antecipam a conclusão. Não numerar parágrafos por padrão; encaminhamentos com mais de um item em letras. Negrito só em conclusão, prazo, valor, providência ou condição excepcional. Comparações de data e número explícitas; documentos citados pela função. Fechamento: "Encaminhe-se." ou "À consideração superior.", local, data, nome, cargo. Texto integral, com exemplos: [references/forma.md](references/forma.md).

{{184-269}}

### Volta 2: entre despachos (aprendizado)

Quando Fábio corrigir um despacho entregue ou validar um padrão: separe correção do caso de regra, redija a regra em uma linha com a origem, ofereça a inclusão em "Aprendizados acumulados" e só registre com o sim dele. Conflito com regra do corpo da skill é apontado, não registrado como exceção. Passo a passo e limites em [references/ciclo-de-aprendizado.md](references/ciclo-de-aprendizado.md).

{{298-318}}

## Referências

| Arquivo | Leia quando |
|---|---|
| [references/anexo-a-modelos-por-tipo.md](references/anexo-a-modelos-por-tipo.md) — Anexo A: modelos por tipo (simples, instrutório, decisório, devolução, pedido de informação, recomendação, exceção, preventivo, múltiplas questões, consulta a unidades, síntese rotulada) | for redigir do zero (passo 3 da elaboração) ou reestruturar um despacho de tipo definido |
| [references/anexo-b-contexto-ecp-tce-es.md](references/anexo-b-contexto-ecp-tce-es.md) — Anexo B: unidades com que a ECP tramita, atos normativos, competências do Secretário, siglas, fluxos típicos, parecer × despacho | o despacho envolver unidades, normas ou competências do TCE-ES |
| [references/anexo-c-exemplo-antes-depois.md](references/anexo-c-exemplo-antes-depois.md) — Anexo C: despacho real anonimizado, antes e depois, com diagnóstico | precisar calibrar o resultado esperado, sobretudo em consulta a unidades |
| [references/forma.md](references/forma.md) — regras completas de forma | for redigir ou revisar a linguagem e a apresentação |
| [references/ciclo-de-aprendizado.md](references/ciclo-de-aprendizado.md) — Volta 2 do ciclo de revisão | Fábio corrigir ou validar um despacho |

Linguagem simples, fórmulas a evitar, tipografia e camada visual: `visual-law` e suas referências.
'''
