---
# ============================================================
# preferencias.md — Preferências operacionais do advogado
# Gravado em: ~/.claude/plugins/config/dr-claudio/preferencias.md
# Diferença pro escritorio.md: aqui ficam ajustes de EXIBIÇÃO e
# ROTINA que o advogado pode editar à mão a qualquer momento,
# sem rodar a skill configurar-escritorio de novo.
# ============================================================
versao: "0.1"
data_atualizacao: "{{AAAA-MM-DD}}"
---

# Preferências operacionais

## Exibição de relatórios

- **Formato de data:** DD/MM/AAAA          <!-- alternativas: DD/MM/AA · AAAA-MM-DD -->
- **Sinalização de urgência:** 🟢🟡🔴      <!-- alternativas: texto puro (OK/ATENÇÃO/URGENTE) -->
- **Tabelas ou listas em relatórios:** tabelas   <!-- alternativas: listas numeradas -->
- **Nível de detalhe padrão:** resumido    <!-- alternativas: completo · só red flags -->

## Rotina de trabalho

- **Confirmação antes de gravar arquivos:** sim   <!-- não = grava direto e avisa -->
- **Auto-apply de ajustes do revisor-senior:** não <!-- sim = aplica ajustes ⚠️ sem perguntar; red flags 🚨 nunca são auto-aplicadas -->
- **Sugerir próximos passos ao final de cada skill:** sim
- **Idioma das mensagens da skill:** pt-BR

## Prazos e calendário

- **Antecedência padrão de alerta de prazo:** 5 dias úteis
- **Contagem exibida:** dias úteis (CPC art. 219)   <!-- mostrar também corridos: sim/não -->
- **Feriados locais a considerar:** {{lista — ex: aniversário da comarca, ponto facultativo estadual}}

## Saída de documentos

- **Formato preferido de entrega:** markdown       <!-- alternativas: .docx (via skill docx) · ambos -->
- **Diretório padrão de saída:** {{caminho — ex: ~/Documentos/pecas/}}
- **Nomenclatura de arquivo:** {{padrao — ex: AAAA-MM-DD-cliente-tipo-peca.md}}

## Notas livres

{{Espaço do advogado. Qualquer instrução recorrente que as skills devem respeitar.
Ex: "Nunca abreviar nome de cliente em relatório interno."
Ex: "Relatórios de revisão sempre começam pelas red flags."}}

> Edite à vontade. As skills releem este arquivo a cada invocação —
> não precisa rodar configurar-escritorio pra mudanças daqui.
