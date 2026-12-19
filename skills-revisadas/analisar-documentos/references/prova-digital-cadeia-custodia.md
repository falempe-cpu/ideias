# Prova digital e cadeia de custódia — protocolo prático

> Referência do Passo 4.2 (item "cadeia de custódia") e do input condicional nº 6 do `analisar-documentos`.
> Cobre screenshots, e-mails, áudios, vídeos e conversas de aplicativo — o material mais comum e mais impugnável.

---

## O que estabelece

- **CPC art. 422** — fotografias, reproduções digitais e documentos eletrônicos servem como prova, **salvo impugnação da autenticidade**. Admissível por padrão; a briga é sobre integridade.
- **CPC art. 384** — **ata notarial**: o tabelião atesta a existência e o conteúdo (página, conversa, áudio) — o upgrade padrão para prova digital frágil.
- **CPP arts. 158-A a 158-F** (Lei 13.964/2019) — cadeia de custódia formalizada no processo penal; no cível não há regramento idêntico, mas os tribunais usam a mesma lógica como **parâmetro de confiabilidade**: quem coletou, quando, como, e se houve alteração no caminho.
- **MP 2.200-2/2001** — assinatura eletrônica ICP-Brasil tem presunção de autenticidade; outras assinaturas eletrônicas valem conforme o acordado entre as partes.

**Escala de robustez (da mais frágil pra mais forte):**

| Nível | Forma | Vulnerabilidade |
|---|---|---|
| 🔴 1 | Screenshot avulso (print) | Editável em segundos; sem metadados; sem contexto da conversa |
| 🟠 2 | Export nativo do aplicativo (ex.: "exportar conversa") com mídia | Melhor contexto; ainda manipulável |
| 🟡 3 | E-mail com cabeçalhos completos (headers) preservados | Cabeçalhos permitem verificação técnica de origem |
| 🟢 4 | Ata notarial do conteúdo (CPC art. 384) | Fé pública sobre existência e conteúdo na data |
| 🟢 5 | Documento nativo digital assinado (ICP-Brasil) ou verificação pericial com hash | Integridade tecnicamente demonstrável |

## Como aplicar nesta skill

1. Todo documento digital do inventário recebe o **nível da escala** na coluna de força, com a vulnerabilidade anotada.
2. Nível 1-2 sustentando **fato central** da tese → ⚠️ obrigatório no relatório: "vulnerável a impugnação — sugiro complementar com ata notarial" (padrão da Camada 4 da skill).
3. Perguntas de custódia que a skill faz quando o dado não veio: quem capturou? em que data? o original (aparelho/conta) ainda existe e está acessível? houve edição, recorte ou compressão?
4. Áudio e vídeo: registrar se há **transcrição** e quem a fez; transcrição não substitui o arquivo — os dois entram juntos.
5. Preservação: recomendar ao advogado guardar o **arquivo original** (não o print do print) e, quando possível, registrar hash do arquivo — custo baixo, blindagem alta.

## Armadilhas

- **Tratar print como imprestável.** Print é admissível (CPC art. 422) e muitas vezes suficiente quando não impugnado — a skill gradua a força, não descarta.
- **Exigir "cadeia de custódia do CPP" em processo cível como requisito formal.** É parâmetro de convencimento, não requisito legal de admissibilidade cível — usar como argumento de força, não de exclusão automática.
- **Aceitar transcrição de áudio sem o áudio.** A parte contrária impugna a fidelidade e a transcrição sozinha desaba.
- **Deixar a ata notarial pra depois.** Conteúdo online sai do ar; conversa é apagada. Se a prova é central e volátil, a recomendação de ata é **urgente** — e o relatório diz isso.

> ⚠️ Apoio interno da skill — confira o inteiro teor e a vigência na fonte oficial antes de citar em peça.
