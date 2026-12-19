<!-- Modelo-base da skill pesquisa-juridica — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Saída principal da skill (Bloco 4 da SKILL.md). Regras: Súmulas/Temas ANTES de acórdãos; cada decisão com tribunal + relator + número + data + ementa curta + ratio; toda citação conferida em fonte primária OU marcada "a conferir pelo advogado"; atribuição precisa (nunca "doutrina amplamente reconhece"); corrente contrária relevante NUNCA omitida (boa-fé). -->

# Pesquisa jurídica — {{TEMA_CURTO}}

## 1. Tese pesquisada

{{TESE_EM_1_2_FRASES}}

## 2. Parâmetros da busca

- **Foco:** {{JURISPRUDENCIA_SUMULAS_DOUTRINA_LEGISLACAO}}
- **Tribunal-alvo:** {{TRIBUNAL}}
- **Janela temporal:** {{PERIODO}}
- **Fontes:** {{PORTAIS_CONSULTADOS}} <!-- portais dos tribunais, painel de repetitivos STJ/STF, DJe, base do escritório. -->

## 3. Súmulas e Temas vinculantes

<!-- Sempre primeiro. Se não houver: "⚠️ Sem Súmula ou Tema vinculante sobre a questão — análise depende de {{NORMAS}} + jurisprudência casuística." -->

### {{🟢_SUMULA_OU_TEMA_N}} — Força {{NIVEL}} {{ESTRELAS}}
**Vitalidade:** {{STATUS_NO_PAINEL_DE_PRECEDENTES}}
> "{{ENUNCIADO_OU_TESE_FIRMADA}}"

{{RATIO_E_NUANCES}} <!-- inclusive requisitos que condicionam a aplicação. -->

## 4. Corrente majoritária (TOP {{3_A_5}})

| # | Decisão | Tribunal/Órgão | Relator | Data | Verif. | Força | Ratio (resumido) |
|---|---------|----------------|---------|------|--------|-------|------------------|
| 1 | {{NUMERO_1}} | {{TRIBUNAL_1}} | {{RELATOR_1}} | {{DATA_1}} | {{✅_OU_A_CONFERIR}} | {{ESTRELAS_1}} | {{RATIO_1}} |

<!-- Ranqueamento: força 40% + aderência ao tema 30% + vitalidade 20% + aderência ao tribunal-alvo 10%. -->

## 5. Corrente minoritária {{SE_HOUVER}}

| # | Decisão | Tribunal | Por que diverge |
|---|---------|----------|-----------------|
| 1 | {{NUMERO}} | {{TRIBUNAL}} | {{FUNDAMENTO_DA_DIVERGENCIA}} |

**Análise:** {{COMO_A_CONTRAPARTE_PODE_USAR_E_COMO_ANTECIPAR}}

## 6. Dissidências relevantes {{SE_HOUVER}}

{{DECISOES_ISOLADAS_EM_CASOS_ANALOGOS}} <!-- remover a seção se não houver. -->

## 7. Doutrina {{SE_FOCO_INCLUIU}}

- **{{AUTOR}}** — *{{OBRA}}*, {{EDICAO_VOLUME}}, p. {{PAGINAS}} — {{POSICAO_RESUMIDA}}
<!-- APENAS doutrina catalogada e conferida (base do escritório) — nunca citar autor/obra de memória. Se não houver catálogo na área: "Sem catálogo doutrinário ativo nesta área — sugestão: cadastrar via base-conhecimento." -->

## 8. Lacunas e oportunidades

- {{TEMA_REPETITIVO_COBRE_OU_NAO}}
- {{TEMA_AFETADO_ADI_PENDENTE_SUMULA_EM_REVISAO}} <!-- alertas de eventos pendentes que podem mudar o entendimento. -->
- {{LACUNA_NO_TRIBUNAL_ALVO}}

## 9. Sugestão de uso (ordem de citação)

1. {{FONTE_MAIS_FORTE}} — {{FUNCAO_NA_ARGUMENTACAO}} <!-- ordem decrescente de força; encerrar com a antecipação da corrente contrária. -->
2. {{SEGUNDA}}
3. (Antecipar adversarial) — {{NOTA_SOBRE_CORRENTE_CONTRARIA}}

## Próximos passos

- [ ] Conferir em fonte primária as decisões marcadas "a conferir" (inteiro teor no portal do tribunal/DJe).
- [ ] {{ENCAMINHAR_PARA_ANALISAR_JURISPRUDENCIA_CONSTRUIR_PETICAO_OU_REDIGIR_PARECER}}
- [ ] {{CADASTRAR_TOP_DECISOES_EM_BASE_CONHECIMENTO}}

---

<!-- SAÍDA AUXILIAR — JSON consumível por construir-peticao / redigir-parecer:
```json
{
  "tema": "{{TEMA_CURTO}}",
  "vinculantes": [{"id": "{{SUMULA_TEMA}}", "forca": {{NIVEL}}}],
  "majoritaria": [{"decisao": "{{NUMERO_1}}", "ratio": "{{RATIO_1}}", "verificada": {{true_false}}}],
  "minoritaria": [{"decisao": "{{NUMERO}}", "risco": "{{USO_ADVERSARIAL}}"}]
}
``` -->
