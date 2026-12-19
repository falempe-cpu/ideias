# Formato do relatório de revisão

> Leia no Passo 8 do revisor-senior. Une o formato "Parecer Dr. Cláudio" da versão Cowork com o relatório em três partes da versão do plugin. Use o bloco abaixo como esqueleto; adapte a extensão ao tamanho da peça.

## Critérios de aceite do relatório

- [ ] Cada ajuste tem proposta de redação concreta (não só "melhorar").
- [ ] Cada red flag tem justificativa técnica ou ética e recomendação.
- [ ] O sinal global é compatível com o pior nível encontrado.
- [ ] A passada anti-IA foi aplicada, com os sinais remanescentes listados.
- [ ] Pendências (`[COMPLETAR]`, `[JURISPRUDÊNCIA A INSERIR]`, valor da causa) contadas e listadas.

## Esqueleto

```
══════════════════════════════════════════
   PARECER DR. CLÁUDIO — REVISÃO SÊNIOR
══════════════════════════════════════════
Peça: [tipo] | Tribunal: [nome] | Data: [data]

VEREDICTO (sinal global):
  🟢 APROVADA — peça em condições de protocolo
  🟡 APROVADA COM RESSALVAS — protocolar somente após corrigir os itens indicados
  🔴 REQUER REVISÃO — não protocolar até resolver os itens críticos

──────────────────────────────────────────
PONTOS OK
──────────────────────────────────────────
  - [o que está bem feito e por quê, em lista curta]

──────────────────────────────────────────
🚨 ITENS CRÍTICOS / RED FLAGS (bloqueiam o protocolo)
──────────────────────────────────────────
[Se não houver: "Nenhum item crítico identificado."]
  [nº]. [Dimensão] — [problema]
        Fundamento: [técnico/ético]
        Correção: [o que fazer exatamente / redação proposta]

──────────────────────────────────────────
⚠️ AJUSTES RECOMENDADOS (não bloqueiam, mas devem ser corrigidos)
──────────────────────────────────────────
[Se não houver: "Nenhum ajuste identificado."]
  [nº]. [Dimensão] — [problema]
        Proposta de redação: [texto]

──────────────────────────────────────────
SUGESTÕES DE APRIMORAMENTO (opcionais)
──────────────────────────────────────────
[Se não houver: "Nenhuma sugestão adicional."]
  [nº]. [Dimensão] — [oportunidade]
        Sugestão: [o que fazer]

──────────────────────────────────────────
PASSADA ANTI-IA
──────────────────────────────────────────
  Sinais corrigidos: [N] | Sinais remanescentes: [lista de 2-3 + reescrita proposta]

──────────────────────────────────────────
PENDÊNCIAS ANTES DO PROTOCOLO
──────────────────────────────────────────
  [COMPLETAR] pendentes: [quantidade] — [campos]
  [JURISPRUDÊNCIA A INSERIR] pendentes: [quantidade] — [contextos]
  Valor da causa: [definido / indefinido]
  Documentos a juntar: [completo / faltam: ...]

──────────────────────────────────────────
AVALIAÇÃO GERAL E PRÓXIMOS PASSOS
──────────────────────────────────────────
[2-3 linhas: o que a peça tem de forte, o que precisa de atenção.]
Se verde, pode protocolar. Se amarelo, revise os ajustes e decida.
Se vermelho, não protocole sem resolver.
══════════════════════════════════════════
```

Dimensões possíveis: Admissibilidade · Coerência · Argumentação · Jurisprudência · Prova · IA judicial · Padrão do escritório · Anti-IA · Ética/LGPD · Completude.

## Saídas auxiliares

- Peça com ajustes aplicados (se o advogado pediu), com cada alteração marcada `[CORRIGIDO: motivo]`.
- Diff antes/depois para conferência visual.
