# Método probatório detalhado

> Leia no Passo 4 quando precisar de critérios finos (inventário, escala de força, admissibilidade formal, prova digital), no Passo 7 para lacunas e ordem de juntada, e no Passo 8 se o advogado preferir o formato "Memorando Probatório". Conteúdo trazido da versão Cowork do analisar-documentos.

Prova mal compreendida, mal organizada ou mal apresentada perde no cartório; prova forte mal aproveitada é desperdício. A análise vem antes de escrever a petição, não depois.

## 1. Inventário

Para cada documento, registre e apresente ao advogado antes de seguir:

| Campo | O que verificar |
|---|---|
| Tipo | Contrato, nota fiscal, e-mail, print de WhatsApp, laudo, certidão, extrato, foto, vídeo, gravação |
| Origem | Quem produziu: parte, terceiro, órgão público, perito |
| Data | Quando foi produzido e quando ocorreu o fato que ele narra |
| Destinatário original | Para quem foi feito (afeta autenticidade e cadeia de custódia) |
| Formato | Original, cópia simples, cópia autenticada, digital com assinatura ICP-Brasil |

## 2. Matriz de valor probatório

```
DOCUMENTO        → FATO QUE PROVA            → FORÇA     → TIPO
[nome/descrição] → [fato jurídico concreto]  → [★★★★☆]   → [direto / indireto / corroborante]
```

Escala em estrelas e sua equivalência com a escala do SKILL.md:

| Estrelas | Descrição | Escala do SKILL.md |
|---|---|---|
| ★★★★★ | Prova direta e incontestável (contrato assinado, certidão pública, laudo oficial) | Alta |
| ★★★★☆ | Direta com risco de questionamento (e-mail autenticado, print com ata notarial) | Alta |
| ★★★☆☆ | Indireta forte (conjunto de indícios convergentes) | Média |
| ★★☆☆☆ | Indireta fraca (indício isolado, testemunho não corroborado) | Baixa |
| ★☆☆☆☆ | Insuficiente sozinha, precisa de complemento | Baixa |
| — | Pode ser usada contra a tese | Inversa |

Tipo: direto (prova o fato sem intermediário: o contrato prova a obrigação); indireto (permite inferir: o extrato indica pagamento); corroborante (sozinho não prova, reforça o conjunto).

## 3. Admissibilidade formal

- Idioma: documento estrangeiro exige tradução juramentada.
- Cópia simples tem valor limitado; autenticada, valor pleno.
- Documento digital sem assinatura ICP-Brasil válida não tem presunção de autenticidade.
- Documento público: chancela, número e órgão emissor identificáveis.

## 4. Prova digital

- Print de WhatsApp, Telegram ou Instagram: sozinho é prova fraca; reforce com ata notarial (o tabelião certifica a tela no momento da lavratura) ou perícia no dispositivo. Ver também [prova-digital-cadeia-custodia.md](prova-digital-cadeia-custodia.md) e, em consumo, a skill extrair-provas-digitais.
- E-mail: imprimir e autenticar não resiste a contestação séria; exporte no formato original (.eml) com cabeçalhos completos.
- Gravação de áudio ou vídeo: transcrição e, se contestada, perícia; verifique a licitude (gravação feita por um dos interlocutores é lícita; de terceiros sem consentimento, não).
- Documento editável ou gerado por IA: vulnerável a alegação de adulteração; reforce com metadados ou perícia.
- Prova que o adversário possa arguir como ilícita (CF art. 5º, LVI): alerte o advogado antes de incluir.

## 5. Lacunas

```
FATO ESSENCIAL               → PROVA DISPONÍVEL   → STATUS
[fato 1 — necessário provar] → [doc X, doc Y]     → ✅ Coberto
[fato 2 — necessário provar] → [sem prova direta] → ⚠️ Fraco
[fato 3 — necessário provar] → [nenhuma prova]    → 🔴 Lacuna
```

Para cada lacuna ou ponto fraco, sugira:
- documento que o cliente talvez tenha e não percebeu ser relevante;
- prova a requerer em juízo (exibição de documento, perícia, ofício a terceiros);
- como a prova testemunhal pode complementar;
- como argumentar a dispensa da prova ou a presunção que a substitui.

## 6. Prova do adversário

- Documentos que a contraparte provavelmente tem e que contradizem a narrativa do cliente.
- Como distingui-los ou neutralizá-los na petição (preempção).
- Quais fatos serão contestados e com que provas.
- Contradição entre documentos do cliente e fatos narrados: resolva antes de protocolar.

## 7. Apresentação

Sequência de juntada:
1. documentos que estabelecem a relação jurídica (contrato, vínculo, negócio);
2. documentos que provam o descumprimento, o ilícito ou o fato gerador;
3. documentos que quantificam o dano ou estabelecem o nexo causal;
4. documentos que corroboram e fecham lacunas.

Cada documento é citado no corpo dos fatos, não jogado em bloco no final: "Como comprova o contrato de prestação de serviços (doc. nº 1, fl. ___), a entrega era em 30 dias." Isso cria âncoras que o juiz confere na hora.

Dados bancários, médicos ou fiscais: avalie pedir segredo de justiça antes de protocolar.

## 8. Formato alternativo: Memorando Probatório

```
══════════════════════════════════════════
     MEMORANDO PROBATÓRIO — DR. CLÁUDIO
══════════════════════════════════════════
Caso: [identificação]  |  Data: [data]
INVENTÁRIO: [N] documentos analisados

PONTOS FORTES         [provas de alta força e o fato que cada uma prova]
PONTOS DE ATENÇÃO     [provas com limitação e como reforçá-las]
LACUNAS               [fatos sem cobertura + como suprir]
RISCOS PROBATÓRIOS    [provas questionáveis, prova adversária previsível, contradições]
ESTRATÉGIA            [sequência de juntada + indexação nos fatos da petição]
══════════════════════════════════════════
```

Ao final: "Com essa análise, posso levar a estratégia probatória direto para a construção da petição. Avançamos para a redação ou há mais documentos para analisar?"
