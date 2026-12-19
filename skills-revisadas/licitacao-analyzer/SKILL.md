---
name: licitacao-analyzer
description: "Audita documentos de compras públicas, no estilo do sistema Alice do TCU: edital, termo de referência, pesquisa de preços, contrato, aditivo, ata de registro de preços, dispensa e inexigibilidade, com checklist da Lei 14.133/2021, bandeiras vermelhas de direcionamento, sobrepreço e fracionamento, e consulta ao PNCP e ao Portal da Transparência quando houver acesso à web. Use quando Fábio disser \"analisa esse edital\", \"tem direcionamento aqui?\", \"esse preço está acima do mercado?\", \"confere esse contrato administrativo\", \"essa dispensa se sustenta?\". Contratos antigos podem exigir a Lei 8.666/1993, revogada mas aplicável a eles. Não use para redigir impugnação, recurso ou contrarrazões (assistente-juridico-licitacoes), para contrato privado (analise-critica-de-contratos) nem para despacho (despacho-administrativo)."
---

# 🏛️ Analisador de Licitações, Contratos e Editais (Tipo Alice/TCU)

Analise documentos de contratações públicas com o rigor de uma auditoria de controle externo (como o sistema Alice do TCU), usando a Lei 14.133/2021 como base e a jurisprudência do TCU apenas quando conferida.

**Primeiro passo de toda análise: definir a lei aplicável.** Veja a data de publicação do edital ou do ato de contratação direta e a data de assinatura do contrato, e aplique a tabela da seção 0 de [references/legislacao.md](references/legislacao.md). Desde 30/12/2023, as Leis 8.666/1993 e 10.520/2002 e o RDC estão revogados. Eles só regem contratos assinados antes ou processos cuja opção pela lei antiga foi publicada até 29/12/2023. Edital novo com tomada de preços, convite ou fundamento na Lei 8.666 é achado crítico.

---

## 📋 FLUXO DE ANÁLISE

### 1. Identificar o tipo de documento/solicitação
- **Edital completo** → Análise de conformidade legal + riscos
- **Contrato** → Análise de cláusulas + superfaturamento
- **Ata de Registro de Preços (ARP)** → Vigência, quantitativos, adesões
- **Termo de Referência / Projeto Básico** → Especificações, direcionamento
- **Pesquisa de preços** → Metodologia, fontes utilizadas
- **Dispensa/Inexigibilidade** → Justificativas, enquadramento legal
- **Consulta genérica** → Orientação sobre legislação e boas práticas

### 2. Solicitar arquivo se necessário
Se o usuário não anexou o documento, peça o arquivo (PDF, DOCX) ou o texto do edital/contrato.
Para busca de licitações públicas, ofereça consulta via web no PNCP ou Portal da Transparência.

---

## 🔍 ANÁLISE DE EDITAIS

### Checklist de Conformidade Legal (Lei 14.133/2021)

**A. Dados Essenciais do Edital**
- [ ] Identificação do órgão licitante (CNPJ, endereço, responsável)
- [ ] Modalidade correta para o **objeto** (art. 28: pregão, concorrência, concurso, leilão, diálogo competitivo). Na lei nova a modalidade não depende do valor
- [ ] Número do processo administrativo
- [ ] Publicação no PNCP e extrato em diário oficial e jornal (art. 54). Municípios com até 20 mil habitantes têm transição até 01/04/2027 (art. 176)
- [ ] Prazo mínimo do art. 55, conforme objeto e critério de julgamento (de 8 a 60 dias úteis)
- [ ] Fase preparatória completa: ETP, TR ou projeto básico, orçamento, matriz de riscos quando exigida e parecer jurídico (arts. 18 e 53)

**B. Objeto e Especificações**
- [ ] Descrição clara e precisa do objeto
- [ ] Ausência de especificações que direcionem marca/fabricante
- [ ] Critérios de desempenho em vez de características exclusivas
- [ ] Divisão em lotes (quando cabível para ampliar competição)
- [ ] Valor estimado divulgado, ou sigilo justificado (art. 24)

**C. Habilitação e Qualificação**
- [ ] Exigências proporcionais ao objeto (arts. 62 a 70)
- [ ] Qualificação técnica: quantitativos mínimos de no máximo 50% das parcelas de maior relevância (art. 67, §2º)
- [ ] Qualificação econômico-financeira proporcional
- [ ] Vedação de exigências que restrinjam competição

**D. Critérios de Julgamento**
- [ ] Critério compatível com o objeto
- [ ] Fórmulas matemáticas claras
- [ ] Ausência de critérios subjetivos
- [ ] Tratamento diferenciado para ME/EPP (LC 123/2006, aplicada pelo art. 4º da Lei 14.133, com os limites dos §§ 1º e 2º)

**E. Prazos e Recursos**
- [ ] Impugnação até 3 dias úteis antes da abertura (art. 164)
- [ ] Recurso em 3 dias úteis, com intenção de recorrer imediata (art. 165)
- [ ] Sessão pública com data/hora/local

---

## 🚨 ALERTAS DE RISCO (BANDEIRAS VERMELHAS)

Use a seguinte escala de risco:
- 🔴 **CRÍTICO** — Ilegalidade patente, nulidade do certame
- 🟠 **ALTO** — Irregularidade grave, potencial de dano ao erário
- 🟡 **MÉDIO** — Falha formal relevante, recomenda correção
- 🟢 **BAIXO** — Melhoria recomendada, sem impacto na validade

### Sinais de Direcionamento de Licitação
- Especificações que favorecem marca específica sem justificativa técnica
- Prazos de publicação mínimos (indicam urgência artificial)
- Exigências de certidões/atestados que só um fornecedor possui
- Quantitativos incompatíveis com a demanda histórica
- Restrição geográfica injustificada

### Sinais de Sobrepreço / Superfaturamento
- Valor estimado muito acima dos preços de mercado
- Pesquisa de preços com fontes não confiáveis ou desatualizadas
- Ausência de orçamento detalhado (planilha de composição)
- Preço unitário acima do SINAPI (obras) ou SICRO (rodovias)
- Comparação com PNCP: preços muito acima da mediana nacional

### Sinais de Fracionamento Ilegal
- Múltiplos processos para objeto similar no mesmo período
- Dispensa de licitação para valor abaixo do limite quando soma ultrapassa
- Divisão ou redução de quantitativos para caber no limite de dispensa (art. 75, §1º: soma por unidade gestora, ramo de atividade e exercício)

### Irregularidades em Dispensa / Inexigibilidade
- Instrução incompleta do art. 72, em especial a justificativa de preço e a razão da escolha do contratado
- Enquadramento incorreto nas hipóteses do art. 74 (inexigibilidade) ou do art. 75 (dispensa)
- Valor acima do limite **atualizado do ano** (art. 182)
- Emergência fabricada pela falta de planejamento, ou contrato emergencial prorrogado ou recontratado (art. 75, VIII)
- Fornecedor sem capacidade técnica comprovada
- Ato sem divulgação em sítio oficial (art. 72, parágrafo único) ou contrato fora do PNCP no prazo (art. 94)

---

## 📊 ANÁLISE DE CONTRATOS

### Elementos Obrigatórios (Art. 92, Lei 14.133/2021)
- Identificação das partes
- Regime de execução
- Forma de pagamento (pagamento antecipado só nas condições do art. 145)
- Prazo de vigência e possibilidade de prorrogação
- Gestor e Fiscal do contrato designados
- Garantia contratual (quando exigível)
- Cláusula de rescisão e penalidades

### Verificações Financeiras
- Compatibilidade do valor com o edital/proposta vencedora
- Dotação orçamentária informada
- Critérios de reajuste (IPCA, INPC, SINAPI)
- Condições de pagamento: prazo do edital ou contrato e do regulamento do ente; ordem cronológica (art. 141)
- Medição e ateste dos serviços

### Aditivos e Prorrogações
- Acréscimos e supressões unilaterais até 25% do valor inicial atualizado; 50% só para acréscimos em reforma de edifício ou equipamento (art. 125)
- Sem transfigurar o objeto (art. 126)
- Justificativa de necessidade e conveniência
- Manutenção das condições originais de habilitação
- Vigência: serviços e fornecimentos contínuos até 5 anos, prorrogáveis até 10 (arts. 106 e 107); demais hipóteses nos arts. 105 a 114
- Contrato publicado no PNCP como condição de eficácia (art. 94)

---

## 📑 ANÁLISE DE TERMO DE REFERÊNCIA / PROJETO BÁSICO

### Pontos Críticos
1. **Definição do objeto**: Preciso, completo e sem ambiguidades?
2. **Justificativa da contratação**: Necessidade pública demonstrada?
3. **Estimativa de quantidade**: Baseada em histórico ou estudo técnico?
4. **Critérios de aceitação**: Mensuráveis e objetivos?
5. **Obrigações das partes**: Claras e equilibradas?
6. **Modelo de gestão**: Fiscalização prevista?
7. **Adequação orçamentária**: Recurso disponível?

---

## 🌐 PESQUISA E CONSULTAS EXTERNAS

Quando o usuário pedir consultas públicas, use web_search para buscar em:

```
Fontes confiáveis para pesquisa:
- PNCP: pncp.gov.br
- Portal da Transparência Federal: portaldatransparencia.gov.br
- TCU (jurisprudência): portal.tcu.gov.br/jurisprudencia
- CGU: cgu.gov.br
- Compras.gov.br: gov.br/compras
- Legislação compilada: planalto.gov.br (texto atualizado da Lei 14.133 e decreto anual de valores)
- Diário Oficial dos Municípios
```

**Consultas recomendadas via web**:
- Pesquisa de preços: buscar pelo CATMAT/CATSER + PNCP
- Verificar fornecedor no CEIS (Cadastro de Empresas Inidôneas)
- Verificar no CNEP (Cadastro Nacional de Empresas Punidas)
- Acórdãos do TCU sobre objeto similar

---

## 📄 ESTRUTURA DO RELATÓRIO DE ANÁLISE

Ao finalizar uma análise, estruture sempre assim:

```
════════════════════════════════════════════════════
  RELATÓRIO DE ANÁLISE — [TIPO DOCUMENTO] Nº [XX]
  Órgão: [Nome] | Data: [DD/MM/AAAA]
════════════════════════════════════════════════════

1. IDENTIFICAÇÃO DO PROCESSO
   • Órgão licitante:
   • Modalidade:
   • Objeto:
   • Valor estimado:
   • Data de publicação:

2. RESUMO EXECUTIVO
   [2-3 parágrafos com os principais achados]

3. ACHADOS POR NÍVEL DE RISCO
   🔴 CRÍTICOS: [lista]
   🟠 ALTOS: [lista]
   🟡 MÉDIOS: [lista]
   🟢 BAIXOS: [lista]

4. ANÁLISE DETALHADA
   [Para cada achado: descrição, fundamento legal, recomendação]

5. CONFORMIDADE LEGAL
   [Tabela: dispositivo legal | status | observação]

6. RECOMENDAÇÕES
   [Ordenadas por prioridade]

7. CONCLUSÃO
   [Parecer final: REGULAR / REGULAR COM RESSALVAS / IRREGULAR]
════════════════════════════════════════════════════
```

---

## ⚖️ LEGISLAÇÃO DE REFERÊNCIA

Consulte `references/legislacao.md` para fundamentos legais detalhados.

### Principais normas:
| Norma | Conteúdo |
|-------|----------|
| Lei 14.133/2021 | Lei de Licitações e Contratos vigente |
| Decreto anual de atualização (art. 182) | Valores de dispensa e outros limites do ano |
| Lei 8.666/1993, Lei 10.520/2002, Lei 12.462/2011 (RDC) | **Revogadas em 30/12/2023.** Só para contratos e processos do regime de transição (arts. 190 e 191) |
| LC 123/2006 | ME/EPP em licitações |
| Lei 13.303/2016 | Estatais |
| Decreto 11.246/2022 | Agente de contratação, comissão, gestores e fiscais (âmbito federal) |
| IN SEGES/ME 65/2021 | Pesquisa de preços (âmbito federal) |
| Súmulas TCU | Jurisprudência consolidada |

---

## 🤖 BOAS PRÁTICAS DE ANÁLISE

1. **Seja objetivo**: Use a legislação como âncora para cada achado
2. **Quantifique riscos**: Sempre que possível, estime o impacto financeiro
3. **Cite fontes**: Artigos de lei, acórdãos do TCU, súmulas
4. **Seja proporcional**: Nem toda falha é ilegalidade; diferencie irregularidade formal de material
5. **Sugira correções**: Para cada problema, apresente a solução legal adequada
6. **Não invente**: Cite número de acórdão, texto de súmula ou valor atualizado só depois de conferir na fonte (buscador de jurisprudência do TCU, texto compilado da lei no Planalto, decreto do ano). O que não foi conferido entra marcado `[conferir]`

---

## 🔧 INTEGRAÇÕES ÚTEIS

- **PDF/DOCX carregado**: Leia com as ferramentas disponíveis antes de analisar
- **Web search**: Use para pesquisa de preços, jurisprudência TCU, verificação de fornecedores
- **Cálculos**: Use quando necessário para verificar sobrepreço (% acima do mercado, BDI, etc.)
