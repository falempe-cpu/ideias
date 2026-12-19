# Gerar contrato — exemplos

> Exemplos de uso completos, movidos do SKILL.md. Leia quando precisar ver o fluxo inteiro aplicado a um caso (diálogo por camadas + trecho da saída final).

> Partes, valores e o "Fundo Y" são fictícios. O percentual mínimo citado para a tabela OAB/SP é ilustrativo: confira a tabela vigente da seccional antes de usar.

### Exemplo 1 — Contrato de honorários por êxito (geração, depois de briefing aceitar caso)

**Cenário:** Continuação do Exemplo 1 de `briefing-cliente` — caso de cobrança indevida do José Pereira aceito; advogado pediu contrato de honorários por êxito 30%.

**Diálogo abreviado:**

> [T0] Skill: [carrega perfil + tabela OAB/SP cadastrada]
>
> [T1] Skill: "Modo geração. Tipo: honorários (por êxito)?"
> Adv: "Isso."
>
> [T2] Skill: [carrega dados do briefing — partes já qualificadas, objeto = ação de cobrança indevida contra Banco X] "Cliente é proponente da relação (paga); ele é também o autor da futura ação. Confirma?"
> Adv: "Sim."
>
> [T3] Skill: "Variáveis essenciais:
> - Valor: percentual de êxito sobre o que? (sobre condenação líquida, sobre dano moral, sobre valor recuperado total)
> - Sucumbência: pertence ao advogado (CPC art. 85)?
> - Cláusula penal por inadimplemento?
> - Renúncia/substabelecimento — política?"
> Adv: [responde — 30% sobre valor recuperado total + sucumbência ao advogado + cláusula penal 10% em caso de transação direta cliente-banco sem advogado + substabelecimento livre]
>
> [T4] Skill: ✅ 30% está dentro da tabela OAB/SP (mínimo 20% por êxito em consumidor). Cláusula penal de 10% é razoável.
> ⚠️ "Cliente é PF — vou incluir cláusula informando-o sobre os riscos e custas processuais (boa prática de transparência)."
>
> [Passo 7] [monta contrato a partir de assets/clausulas/honorarios-exito/]
> [Passo 7.5] [anti-IA pass]
> [Passo 8] [revisor-senior — ✅ OK, 1 ajuste editorial leve aplicado]
>
> [Passo 9] Skill: "Contrato pronto. Sinal: 🟢 Verde. Checklist:
> ✅ Qualificação completa (PF: nome, CPF, profissão, estado civil, endereço — todos coletados no briefing)
> ✅ Tabela OAB/SP respeitada
> ✅ Cláusula penal proporcional
> Próximos passos: encaminhar pra cliente assinar? Tem MCP DocuSign disponível — quer fluxo de assinatura digital?"

**Saída final (trecho — cláusulas centrais):**

```markdown
# Contrato de Prestação de Serviços Advocatícios — Honorários por Êxito

## Cláusula 1ª — Objeto
A CONTRATADA prestará ao CONTRATANTE os serviços advocatícios necessários ao ajuizamento e acompanhamento da ação judicial de obrigação de não-fazer cumulada com repetição de indébito e indenização por dano moral, em face do Banco X.

## Cláusula 2ª — Honorários por êxito
2.1. Os honorários da CONTRATADA serão de **30% (trinta por cento)** sobre **o valor total efetivamente recuperado** pelo CONTRATANTE — entendido como soma da repetição de indébito (incluindo juros e correção), do montante de eventual condenação por dano moral, e dos valores cessantes pela cessação da cobrança.

2.2. Em caso de **transação direta** entre o CONTRATANTE e o Banco X sem participação da CONTRATADA, durante a vigência deste contrato, fica devida cláusula penal de 10% sobre o valor transacionado, a título de remuneração pelos serviços já prestados.

2.3. Os honorários sucumbenciais, quando arbitrados, pertencem à CONTRATADA, nos termos do art. 85 do CPC.

## Cláusula 3ª — Custas e despesas processuais
3.1. As custas processuais, perícias e demais despesas processuais correm por conta do CONTRATANTE, salvo deferimento da gratuidade da justiça.

3.2. O CONTRATANTE declara estar ciente dos seguintes riscos:
- Ação judicial não tem garantia de êxito.
- Em caso de improcedência, há possibilidade de condenação em honorários sucumbenciais à parte contrária (a serem suportados pelo CONTRATANTE, salvo se deferida a gratuidade).
- O prazo razoável de tramitação é estimado em 12 a 36 meses, sem garantia.

## Cláusula 8ª — LGPD
[...]

## Cláusula 9ª — Foro
Para dirimir eventuais controvérsias decorrentes deste contrato, as partes elegem o foro da Comarca de São Paulo/SP.
```

---

### Exemplo 2 — Revisão de minuta de NDA com cláusula abusiva (modo revisão)

**Cenário:** Cliente PJ (startup tech) recebeu NDA de fundo de investimento querendo acessar produção em due diligence. Quer saber o que aceitar e o que mudar antes de assinar.

**Diálogo abreviado:**

> [T1] Skill: "Modo revisão. NDA. Cola a minuta."
> Adv: [cola]
>
> [T2] Skill: "Cliente é destinatário (o fundo propôs); cliente vai dar acesso. O que proteger prioritariamente?"
> Adv: "Sigilo da propriedade intelectual e dados de clientes da startup. Quer rapidez no fechamento."
>
> [T3+T6] Skill: [audita cláusula por cláusula]
>
> Skill: "Auditoria pronta. Sinal: 🟡 Amarelo. 11 cláusulas auditadas: 6 ✅, 3 🟡, 1 🔴, 1 🚨.
>
> Destaques:
> - **🚨 Cláusula 7 (Indenização):** prevê multa de R$ 2 milhões + ressarcimento integral por qualquer 'vazamento atribuível à startup', sem prova de dolo/culpa. **Inversão do ônus** + cláusula penal desproporcional. **Recuso aceitar como está.** Contraproposta: multa de 10% do valor da operação OU R$ 200k (o que for menor), comprovado dolo/culpa grave, abatida do dano efetivamente comprovado.
>
> - **🔴 Cláusula 4 (Exclusividade de relacionamento):** durante o período de due diligence, startup fica impedida de conversar com outros investidores. **Não é função de NDA**. Contraproposta: remover cláusula (vira side-letter separada se de fato for parte do deal).
>
> - **🟡 Cláusula 6 (Prazo de sigilo):** 10 anos é muito (padrão de mercado é 3-5). Negociar 5.
> - **🟡 Cláusula 9 (Foro):** Nova York — abusivo pra startup brasileira. Negociar foro de SP.
> - **🟡 Cláusula 10 (Lei aplicável):** Delaware. Negociar lei brasileira."

**Saída final (trecho — tabela de auditoria):**

```markdown
# Auditoria de NDA — recebido de [Fundo Y]

**Sinal global: 🟡 AMARELO** (assinável com 2 alterações críticas + 3 negociações)

## Tabela cláusula-por-cláusula

| Nº | Cláusula | Status | Motivo | Ação sugerida |
|----|----------|--------|--------|---------------|
| 1 | Definição de "Informação Confidencial" | ✅ Aceitar | Razoavelmente delimitada | — |
| 2 | Exceções (informação pública, conhecida prévia, etc.) | ✅ Aceitar | Padrão de mercado | — |
| 3 | Obrigações da Receptora | ✅ Aceitar | Razoável | — |
| 4 | Exclusividade de relacionamento (90 dias) | 🔴 Contrapropor | Não é função de NDA. Restringe negociação | Remover. Se essencial ao deal, vira side-letter separada |
| 5 | Devolução/destruição ao fim | ✅ Aceitar | Padrão | — |
| 6 | Prazo de sigilo (10 anos) | 🟡 Negociar | Acima do padrão (3-5) | Contrapropor 5 anos |
| 7 | Indenização (R$ 2 milhões + ressarcimento integral, sem prova de culpa) | 🚨 Recusar | Cláusula penal desproporcional + inversão de ônus | Contrapropor: máximo R$ 200k OU 10% do valor da operação, mediante comprovação de dolo/culpa, abatida do dano efetivamente provado |
| 8 | Não-uso pra fins próprios | ✅ Aceitar | Padrão | — |
| 9 | Foro: Nova York | 🟡 Negociar | Abusivo pra startup BR | Foro de São Paulo/SP |
| 10 | Lei aplicável: Delaware | 🟡 Negociar | Desnecessária complexidade | Lei brasileira |
| 11 | Resilição mediante 30 dias | ✅ Aceitar | Razoável | — |

## Contrapropostas (redação substitutiva)

### Cláusula 4 (sugerida nova redação ou supressão)
> "Cláusula suprimida — exclusividade de negociação é matéria de term sheet, não de NDA."

### Cláusula 7 — Indenização
> "7.1. O descumprimento das obrigações de confidencialidade previstas neste instrumento, **uma vez comprovados o dolo ou a culpa grave da parte infratora**, ensejará o pagamento de indenização limitada ao menor entre: (a) o dano efetivamente comprovado, deduzidos eventuais valores já recebidos; ou (b) 10% (dez por cento) do valor da operação que originou este NDA, ou R$ 200.000,00 (duzentos mil reais), o que for menor."

## Recomendação acionável

**Não assinar como está.** Encaminhar contraproposta com cláusulas 4 e 7 (críticas) + abrir negociação amigável sobre 6, 9 e 10. Sinalizar ao fundo que a startup tem interesse no deal, e que essas mudanças refletem padrão de mercado pra fase de due diligence.

Se fundo recusar firme as alterações de cláusulas 4 e 7, **recomendo não assinar** — risco assimétrico inaceitável.
```
