<!-- Modelo-base da skill analisar-jurisprudencia — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Saída principal da skill (Bloco 4 da SKILL.md). Regra de ouro: ATRIBUIÇÃO PRECISA — tribunal + número + data + trecho, nunca "entendimento pacífico" ou "consolidada de longa data". Toda citação carrega o status de verificação em fonte primária (site do tribunal / DJe / inteiro teor). -->

# Análise jurisprudencial — {{APELIDO_DO_CASO}}

**Data:** {{DATA}}
**Modo:** {{ANALISE_PRO_OU_CONTRA}}
**Tribunal-alvo:** {{TRIBUNAL_GRAU}}

## 1. Resumo executivo

{{SINAL}} **{{CONCLUSAO_EM_1_FRASE}}**
<!-- Cobertura da tese: ✅ alta / 🟡 parcial / 🔴 insuficiente + nº de decisões fortes e status de verificação. -->

{{SINTESE_NUMERICA}} <!-- ex.: "N decisões analisadas, X conferidas em fonte primária, Y a confirmar, Z a não usar." -->

## 2. Tese e tribunal-alvo

- **Tese/questão central:** {{TESE}}
- **Onde a peça vai:** {{TRIBUNAL_ALVO}} <!-- define o que é vinculante vs persuasivo. -->

## 3. Tabela decisão × dados

| # | Decisão | Verificação | Força (0-5) | Vitalidade | Aplicabilidade |
|---|---------|-------------|-------------|------------|----------------|
| 1 | {{DECISAO_1}} | {{✅_CONFERIDA_OU_⚠️_A_CONFERIR_OU_🚨_NAO_LOCALIZADA}} | {{FORCA_1}} | {{VITALIDADE_1}} | {{APLICABILIDADE_1}} |

<!-- Escala de força (references/forca-vinculante-cpc-927.md): 5 = súmula vinculante STF/lei; 4 = Tema repetitivo STJ/STF + ADI/ADC (CPC art. 927); 3 = súmula simples STJ/STF/TST + IRDR; 2 = acórdão de Turma/Seção de tribunal superior; 1 = acórdão de TJ/TRF/TRT; 0 = monocrática/1ª instância. -->

## 4. Análise individual

### #{{N}} — {{IDENTIFICACAO_DA_DECISAO}}

- **Verificação em fonte primária:** {{STATUS_E_ONDE_CONFERIR}} <!-- 🚨 não localizada = NÃO USAR até confirmar. Citação entre aspas: cotejada contra o inteiro teor. -->
- **Ratio decidendi:** {{ISSUE_RULE_APPLICATION_HOLDING}} <!-- distinguir ratio de obiter dictum. -->
- **Força:** {{NIVEL_E_POR_QUE}}
- **Aplicação ao caso:** {{COTEJO_FATICO}} <!-- fatos da decisão original × fatos do cliente. -->
- **Distinções relevantes:** {{CADA_DISTINCAO_CLASSIFICADA}} <!-- inofensiva / crítica (distinguishing) / reversa (usável contra) — ver references/distinguishing-overruling-pt-br.md. -->
- **Vitalidade:** {{OVERRULING_MODULACAO_TEMA_POSTERIOR}} <!-- conferir painel de repetitivos STJ/STF via pesquisa-juridica. -->
- **Risco adversarial:** {{COMO_A_CONTRAPARTE_PODE_USAR}}

<!-- Repetir o bloco por decisão. -->

## 5. Análise de conjunto

- **Convergência:** {{CONVERGEM_OU_DIVERGEM}}
- **Cobertura da tese:** {{INTEIRA_PARTE_PONTO_LATERAL}}
- **Sobreposição:** {{REDUNDANCIAS_A_DESCARTAR}}
- **Lacuna jurisprudencial:** {{PONTO_SEM_DECISAO}}

## 6. Pontos de atenção (Camada 4)

<!-- Pelo menos 1 ponto OU "sem sinais detectados". Sinais: citação não localizada (🚨), overruling (🚨 não usar), decisão >10 anos em matéria evoluída, Tema afetado/ADI pendente, voto vencido citado como acórdão, trecho fora de contexto, ratio "alongada" pra fato não coberto. -->

### {{SINAL_1}} {{TITULO_1}}
{{DESCRICAO_E_ORIENTACAO_1}}

## 7. Estratégia de uso

**Ordem recomendada na peça** (mais vinculante primeiro):
1. {{DECISAO_MAIS_FORTE}} — {{COMO_APRESENTAR}} <!-- forma CPC art. 489: súmula = enunciado + nº + tribunal; Tema = ementa do leading case + nº + trecho do voto condutor; acórdão = ementa + número completo + relator + data. -->
2. {{SEGUNDA}}

**Distinguishing a antecipar:** {{DISTINCAO_PROVAVEL_DO_ADVERSARIO_E_REBATE_PREVENTIVO}}

**Decisões a NÃO usar:** {{LISTA_COM_JUSTIFICATIVA}} <!-- fraca, vetusta, fora de contexto, voto vencido, não confirmada. -->

## 8. Lacunas para pesquisa adicional

{{LACUNAS}} <!-- O que buscar via pesquisa-juridica, com termo de busca sugerido. Se nenhuma: "Nenhuma crítica." -->

---

<!-- SAÍDA AUXILIAR — JSON consumível por construir-peticao:
```json
{
  "tese": "{{TESE}}",
  "decisoes": [
    {"citacao": "{{DECISAO_1}}", "ratio": "{{RATIO_1}}", "forca": {{0_A_5}}, "verificada": {{true_false}}, "usar": {{true_false}}}
  ]
}
``` -->
