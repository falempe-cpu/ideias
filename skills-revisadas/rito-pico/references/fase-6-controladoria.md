# Fase 6 · Controladoria (o painel)

Objetivo: dar ao advogado um painel local, que abre com dois cliques, mostrando produção, fila, pautas e meta. Nunca vazio, com a identidade dele. Saída: `controladoria/index.html` e `controladoria/data/*.js` semeados.

Na advocacia, controladoria jurídica é quem acompanha prazos e indicadores. Este painel faz isso para o marketing.

## Passos

1. Rode a skill `controladoria` no modo "montar": ela copia o painel do plugin para `controladoria/`, aplica cores e nome do `base/imagem.md` e semeia os dados com o que já existe:
   - `registro-de-pecas.md` vira a produção;
   - o que foi agendado na Fase 5 vira a fila;
   - a meta de 90 dias do `base/posicionamento.md` vira o card de meta;
   - uma primeira leva de pautas (rode o Informativo uma vez se ainda não houver).
2. Peça para ele abrir o `index.html` e dizer se ficou com a cara dele. Ajuste cores ou textos a pedido.
3. Ensine: "para atualizar, me peça 'atualiza meu painel'. Na Fase 7 ele passa a se atualizar sozinho, e o bloco 'Aguardando você' mostra o que está na caixa de aprovação."
4. Diga que o painel é dele: seções podem entrar ou sair a pedido. A única regra fixa é que as rotinas automáticas só mexem nos dados, nunca no visual.

## Fechamento

Verifique que o painel abre e não tem bloco vazio. Marque a Fase 6: "Sua Controladoria está de pé."
