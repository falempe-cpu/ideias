# Checklists Rápidos de Análise

## CHECKLIST PREGÃO ELETRÔNICO (Lei 14.133/2021)

- [ ] Publicado no PNCP (art. 54) com o prazo do art. 55: 8 dias úteis para bens e 10 dias úteis para serviços comuns, com menor preço ou maior desconto
- [ ] Objeto é bem ou serviço comum, inclusive serviço comum de engenharia (art. 29)?
- [ ] Valor estimado divulgado, ou sigilo justificado (art. 24)
- [ ] Critério: menor preço ou maior desconto
- [ ] Fase de lances eletrônicos prevista
- [ ] Tratamento diferenciado ME/EPP incluído (cota reservada, empate ficto)
- [ ] Documentos de habilitação: certidões obrigatórias (CND, FGTS, trabalhista, falências)
- [ ] Prazo de validade das propostas definido no edital (a lei não fixa mínimo)
- [ ] Impugnação: até 3 dias úteis antes da abertura, com resposta em até 3 dias úteis (art. 164)
- [ ] Pregoeiro (agente de contratação) e equipe de apoio designados (art. 8º)
- [ ] ETP, TR, matriz de riscos (quando exigida) e parecer jurídico no processo (arts. 18 e 53)
- [ ] Dotação orçamentária informada
- [ ] Minuta do contrato anexa (art. 18, VI), salvo substituição admitida pelo art. 95

---

## CHECKLIST CONCORRÊNCIA (Lei 14.133/2021)

- [ ] Edital no PNCP com o prazo do art. 55 para o objeto e o critério (10, 25, 35 ou 60 dias úteis; ver references/legislacao.md, 1.2)
- [ ] Extrato no diário oficial do ente e em jornal diário de grande circulação (art. 54, §1º)
- [ ] Agente de contratação designado ou, para bens e serviços especiais, comissão de no mínimo 3 membros (art. 8º, §2º)
- [ ] Habilitação: jurídica + técnica + econômica + regularidade fiscal
- [ ] Julgamento objetivo com critérios claros
- [ ] Recursos com prazo de 3 dias úteis e intenção de recorrer imediata (art. 165)
- [ ] Homologação e adjudicação pela autoridade competente

---

## CHECKLIST DISPENSA DE LICITAÇÃO

- [ ] Hipótese de dispensa corretamente identificada (art. 75)
- [ ] Valor dentro do limite **atualizado do ano** (art. 182; ver tabela em references/legislacao.md, 1.8)
- [ ] Fracionamento: somar as despesas da mesma unidade gestora com objetos do mesmo ramo de atividade no exercício (art. 75, §1º)
- [ ] Dispensa eletrônica precedida de aviso por 3 dias úteis, quando aplicável (art. 75, §3º)
- [ ] Emergência (VIII): só o necessário, parcelas em até 1 ano, sem prorrogação nem recontratação da mesma empresa
- [ ] Instrução do art. 72 completa: demanda, estimativa de despesa, pareceres, compatibilidade orçamentária, habilitação, razão da escolha, justificativa de preço e autorização
- [ ] Verificação do fornecedor no CEIS e CNEP
- [ ] Ato autorizativo ou extrato divulgado em sítio oficial (art. 72, parágrafo único) e contrato no PNCP em 10 dias úteis (art. 94, II)

---

## CHECKLIST INEXIGIBILIDADE

- [ ] Hipótese enquadrada corretamente (art. 74, I a V)
- [ ] Fornecedor exclusivo: exclusividade comprovada por atestado, contrato, declaração do fabricante ou outro documento idôneo, sem preferência por marca (§1º)
- [ ] Serviço técnico (III): natureza predominantemente intelectual e notória especialização demonstradas (§3º); não cabe para publicidade
- [ ] Artista (II): consagração pela crítica especializada ou pela opinião pública; empresário exclusivo, se houver (§2º)
- [ ] Imóvel (V): avaliação prévia, inexistência de imóvel público vago e justificativa da singularidade (§5º)
- [ ] Justificativa de preço e demais itens do art. 72
- [ ] Ato divulgado em sítio oficial (art. 72, parágrafo único) e contrato no PNCP em 10 dias úteis (art. 94, II)
- [ ] Verificação no CEIS e CNEP

---

## PERGUNTAS-CHAVE PARA DETECTAR IRREGULARIDADES

### Sobre o edital
1. As especificações técnicas permitem ampla concorrência ou restringem a poucos fornecedores?
2. Algum requisito de habilitação é desproporcional ao objeto?
3. Os prazos foram cumpridos ou são mínimos (indício de urgência artificial)?
4. O valor estimado é compatível com pesquisa de mercado?
5. Há licitações anteriores com mesmo objeto para verificar padrão?

### Sobre o fornecedor vencedor
1. O fornecedor está inscrito em cadastros de inidôneos (CEIS/CNEP)?
2. O CNPJ tem capacidade técnica e operacional para executar o objeto?
3. O fornecedor já ganhou licitações deste mesmo órgão antes?
4. Há sócios em comum com outros vencedores?

### Sobre os preços
1. O preço proposto é muito próximo do estimado (cartelização)?
2. Todos os licitantes ofertaram preços próximos uns dos outros?
3. Houve apenas um licitante ou desistências suspeitas?
4. O preço unitário está acima do SINAPI/SICRO/PNCP?

### Sobre a execução
1. Os pagamentos foram realizados antes da entrega/medição?
2. O fiscal atestou serviços não executados?
3. Há aditivos sucessivos que superam os limites legais?
4. Os produtos/serviços entregues correspondem ao contratado?

---

## INDICADORES DE RISCO NUMÉRICOS

| Indicador | Alerta | Crítico |
|-----------|--------|---------|
| % acima do SINAPI | > 10% | > 30% |
| % acima da mediana PNCP | > 15% | > 40% |
| Nº de licitantes na sessão | = 2 | = 1 |
| Prazo de publicação | = mínimo legal | < mínimo legal |
| BDI aplicado (obras civis) | > 28% | > 35% |
| Aditivos acumulados | > 20% | > 25% |
| Prazo para pagar | < 5 dias | < 1 dia |

---

## MODELOS DE ACHADOS (para o relatório)

### Modelo — Direcionamento de Licitação
```
ACHADO [🔴/🟠]: Especificação técnica restritiva — possível direcionamento
Descrição: O edital (item X.Y) exige [especificação], característica exclusiva/
predominantemente associada a [marca/produto], sem justificativa técnica adequada.
Fundamento: Arts. 9º, I, e 41, I, da Lei 14.133/2021; Súmula TCU 177; [acórdão do TCU conferido no buscador, se houver].
Impacto: Restrição artificial da competitividade, possível favorecimento de fornecedor.
Recomendação: Reformular especificação para critérios de desempenho, admitindo produtos 
equivalentes. Publicar nova versão do edital com prazo adequado.
```

### Modelo — Sobrepreço
```
ACHADO [🔴/🟠]: Sobrepreço — valor estimado acima do mercado
Descrição: O valor estimado para [item] é R$ [X], enquanto a mediana no PNCP é 
R$ [Y], representando sobrepreço de [Z]%.
Fundamento: Art. 6º, LVI, e art. 23 da Lei 14.133/2021; IN SEGES/ME 65/2021 (âmbito federal); [acórdão do TCU conferido, se houver].
Impacto: Potencial dano ao erário de R$ [valor da diferença].
Recomendação: Refazer pesquisa de preços com metodologia adequada, utilizando 
fontes oficiais (PNCP, Painel de Preços). Homologar apenas proposta dentro do preço de mercado.
```

### Modelo — Fracionamento
```
ACHADO [🔴]: Fracionamento ilegal de despesas
Descrição: Identificadas [N] dispensas de licitação para [objeto similar] no período 
de [datas], com valores individuais abaixo do limite legal, porém somando R$ [total], 
superior ao limite de R$ [limite atualizado do ano] para dispensa.
Fundamento: Art. 75, I ou II, e §1º, da Lei 14.133/2021; decreto de atualização de valores do exercício (art. 182).
Impacto: Burla ao processo licitatório, vedação expressa.
Recomendação: Apurar a responsabilidade e avaliar a anulação dos atos (art. 71). 
Instaurar tomada de contas especial se houver dano ao erário. Realizar licitação para 
contratações futuras do mesmo objeto.
```
