# Checklist anti-IA expandido — por tipo de peça

> Referência da Varredura 3 do `revisor-senior`.
> **Fonte canônica:** [escrita-humana-juridica.md](escrita-humana-juridica.md) (nesta pasta). Este arquivo **não reinventa** aquele doc — ele o operacionaliza pra revisão: ordem de varredura, tolerâncias numéricas por tipo de peça e critérios de sinal (✅/⚠️/🚨).
> Regra de ouro herdada de lá: jargão jurídico tradicional (`data venia`, `destarte`, `restou demonstrado`) **não é vício em si** — vício é acúmulo e uso ornamental.

---

## Ordem de varredura

1. **Léxico** — bandeiras vermelhas de vocabulário IA (§1.1, 1.7, 1.8 do doc canônico).
2. **Estrutura** — gerúndios em série, synonym cycling, trigramas, listas bold+dois-pontos, em-dash, aspas curvas (§1.2, 1.3, 1.6, 1.10, 1.11, 1.13).
3. **Conteúdo** — atribuições vagas, conclusão genérica, hedge encadeado, artefatos de chatbot (§1.5, 1.9, 1.14, 1.15).
4. **Voz** — variação de frase, voz ativa/passiva, sycophancy (§1.16, 3.1) + aderência ao `escritorio.md`.
5. **Pergunta final** — "O que ainda faz esse texto soar gerado por IA?" Listar 2-3 sinais remanescentes e propor reescrita.

Cada achado recebe sinal:

| Sinal | Critério |
|---|---|
| ✅ | Dentro da tolerância do tipo de peça |
| ⚠️ Ajuste | Acima da tolerância, mas não compromete credibilidade da peça inteira — propor reescrita pontual |
| 🚨 Red flag editorial | Padrão IA denso o bastante pra pôr em risco a credibilidade perante o juízo (ou disparar despacho pedindo declaração de autoria) — recomendar reescrita manual da seção |

---

## Tolerâncias numéricas por tipo de peça

Contagens são **na peça inteira**, salvo indicação. Quando o `escritorio.md` declara padrão mais permissivo (ex: casa tradicional que usa mais latim), o padrão do escritório vence — exceto Grupo 1 (vícios IA puros), que não tem exceção.

### Petição inicial / contestação / réplica

| Item | Tolerância | Acima disso |
|---|---|---|
| Latinismos | 2-3 | ⚠️ |
| Trigramas tradicionais ("douta, salutar e necessária") | 1-2 | ⚠️; 4+ → 🚨 |
| Conectivos pomposos (destarte, outrossim, não obstante) | 1 por seção | ⚠️ |
| Gerúndios analíticos em sequência no mesmo período | 1 | 3+ no mesmo período → 🚨 |
| Sinônimos pra mesma parte em 2 parágrafos | 2 (ex: "o autor" / "a parte autora") | 4+ → ⚠️ (synonym cycling) |
| "Restou demonstrado/comprovado" | 3-4 | 8+ → ⚠️ |
| Em-dash | ~0 (usar vírgula, dois pontos, parênteses) | qualquer densidade → ⚠️ |
| Bullet com header bold + dois pontos no corpo | 0 (estrutura é "I — Dos Fatos" + parágrafos numerados) | qualquer → ⚠️ |
| Atribuição vaga sem fonte ("doutrina amplamente reconhece") | 0 | qualquer → ⚠️; se sustenta tese central → 🚨 |
| Conclusão positiva genérica ("decisão justa e equânime") | 0 | ⚠️ |
| Emoji, artefato de chatbot, disclaimer de IA | 0 | 🚨 |

### Recurso (apelação, agravo, RE/REsp)

Tudo da inicial, mais:

| Item | Tolerância | Observação |
|---|---|---|
| "Restou demonstrado" na fase recursal | mais tolerado (uso tradicional) | vira ⚠️ só quando 10+ |
| "Data venia" | 1-2 | 4+ na mesma peça → ⚠️ |
| "Egrégio" | ok pra tribunal ad quem | dirigido a juízo de 1ª instância → ⚠️ (erro de registro, cheiro de template) |
| Falsas escalas históricas ("do direito romano à Constituição Cidadã") | 0 | ⚠️ — recurso não é aula de história |

### Parecer jurídico

| Item | Tolerância | Observação |
|---|---|---|
| Trigramas | ~0 | parecer é analítico, não retórico |
| Hedge | permitido quando há divergência real **com nome + fonte** | hedge encadeado sem fonte ("em que pese eventual entendimento diverso sob certas circunstâncias") → ⚠️ |
| 1ª pessoa nas conclusões ("entendo", "este parecerista") | permitida | — |
| Conclusão sem cenários concretos ("a operação pode prosperar") | 0 | ⚠️ — exigir cenários e condições |

### Contrato

| Item | Tolerância | Observação |
|---|---|---|
| Trigramas em cláusula | 0 | risco de ambiguidade interpretativa → ⚠️ sempre |
| Adjetivos avaliativos ("excelente serviço", "qualidade superior") | 0 | ⚠️ — fora do registro dispositivo |
| "Em conformidade com" repetido | 2-3 | 6+ → ⚠️, trocar por "conforme" |
| Voz passiva em cláusula dispositiva | normal | ✅ |
| Negrito | só títulos de cláusula e penalidades | negrito aleatório → ⚠️ |

---

## Falso-positivos — NÃO marcar

Herdado do Grupo 2 do doc canônico. O revisor **não aponta** como vício:

- Voz passiva tradicional de peça ("verifica-se dos autos", "restou demonstrado" em dose normal).
- Negrito em pedidos e teses principais (é padrão e ajuda a leitura em diagonal, inclusive por IA judicial).
- Estrutura formal "I — Dos Fatos / II — Do Direito / III — Dos Pedidos" com parágrafos numerados.
- Latim tecnicamente necessário (`pacta sunt servanda` em tese contratual; `in dubio pro reo` em criminal).
- Verbos técnicos "constitui/configura/caracteriza" quando classificam juridicamente (só viram vício substituindo "é" em frase banal).

Marcar falso-positivo é tão ruim quanto deixar vício passar: o advogado perde confiança no revisor.

---

## Procedimento de reescrita

Pra cada ⚠️/🚨, a proposta de redação segue o padrão do relatório:

```
[Seção/parágrafo] — [padrão detectado]
Antes:  "..."
Depois: "..."
Por quê: [1 linha — qual sinal do doc canônico]
```

Exemplo real (do Exemplo 1 do SKILL.md):

```
III.2 §1 — chuva de gerúndios (§1.2 do doc canônico)
Antes:  "A prova ressalta a versão da Ré, evidenciando ausência de horas extras,
         contribuindo para o afastamento das pretensões, demonstrando a improcedência."
Depois: "A prova confirma a versão da Ré: não há horas extras.
         As pretensões devem ser afastadas."
Por quê: 4 gerúndios analíticos no mesmo período; tolerância é 1.
```

## Interação com o padrão do escritório

1. Carregar seção 5 e 6 do `escritorio.md` **antes** da varredura.
2. Ajustar tolerâncias declaradas (latim, trigramas, conectivos) pro padrão da casa.
3. Grupo 1 (vícios IA puros) e vedações OAB **nunca** são relaxados — são piso, não preferência.
4. No relatório, indicar quando um ⚠️ veio de conflito com o padrão da casa e não do checklist geral ("peça usa 5 latinismos; seu perfil declara máximo 2").
