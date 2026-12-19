<!-- Modelo-base da skill base-conhecimento — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Esqueleto do sub-fluxo 2.3 (curar jurisprudência preferida). Salvo em ~/.claude/plugins/config/dr-claudio/base/jurisprudencia/<area>/<slug>.md. REGRA: decisão só entra "verificada" após conferência em FONTE PRIMÁRIA (site do tribunal / DJe, inteiro teor). Sem conferência = flag NÃO-VERIFICADA obrigatória — evita propagar alucinação jurisprudencial dentro do banco do escritório. Ratio, força e vitalidade vêm de analisar-jurisprudencia (modo curatorial). -->

---
tribunal: {{TRIBUNAL}}
numero: {{NUMERO_COMPLETO_DO_PROCESSO_OU_SUMULA}}
relator: {{RELATOR}}
orgao_julgador: {{TURMA_SECAO_PLENO}}
data_julgamento: {{AAAA-MM-DD}}
tese_ancorada: {{SLUG_DA_TESE}} # vínculo com o catálogo de teses
forca: {{0_A_5}} # 5=súmula vinculante/lei; 4=Tema repetitivo/ADI-ADC; 3=súmula simples/IRDR; 2=acórdão de trib. superior; 1=acórdão regional; 0=monocrática/1ª instância
vitalidade: {{alta_media_a-confirmar_superada}}
verificacao_fonte_primaria: {{confirmada_pendente}}
status: {{VERIFICADA_OU_⚠️_NAO-VERIFICADA}}
fonte: {{URL_OU_REFERENCIA_DO_DJE}}
tags: [{{TAG_1}}, {{TAG_2}}]
data_cadastro: {{AAAA-MM-DD}}
---

# {{IDENTIFICACAO_CURTA}} — {{TRIBUNAL}}

<!-- ex.: "AC 5012345-50.2022.4.03.6000 — TRF-3" ou "Súmula 338 — TST" -->

## Ementa

> {{EMENTA_TRANSCRITA_DO_INTEIRO_TEOR}}
<!-- Transcrição fiel — citação entre aspas exige cotejo contra a fonte primária. -->

## Ratio decidendi

{{RATIO}}
<!-- Extraída por analisar-jurisprudencia: issue + rule + application + holding, em prosa compacta. Distinguir ratio de obiter dictum. -->

## Aplicabilidade para o escritório

- **Casos típicos onde usar:** {{CENARIOS}}
- **Como apresentar em peça (CPC art. 489):** {{FORMA_DE_CITACAO}} <!-- súmula: enunciado + nº + tribunal; Tema: ementa do leading + nº + trecho do voto condutor; acórdão: ementa + número + relator + data. -->
- **Distinções que a contraparte pode invocar:** {{DISTINGUISHING_PROVAVEL}}

## Vitalidade

{{NOTAS_DE_VITALIDADE}}
<!-- Overruling? Modulação? Tema repetitivo posterior cobrindo a questão? Data da última checagem no painel de precedentes. -->

## ⚠️ Atenção {{SE_NAO_VERIFICADA}}

{{AVISO_DE_CONFERENCIA}}
<!-- Se status = NÃO-VERIFICADA: "Conferência pendente. Confirmar fonte primária (site do tribunal / DJe, inteiro teor) antes de citar em peça." Remover a seção quando confirmada. -->
