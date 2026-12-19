# Formatos

Regras padrão de partida. Os "Padrões próprios" da base do advogado têm prioridade sobre tudo aqui. Toda peça termina com o parecer da Trava OAB.

## Carrossel (Instagram e LinkedIn)

Estrutura padrão de 7 a 10 slides, uma ideia por slide, de 15 a 35 palavras por slide (o excesso vai para a legenda):

| Slide | Função |
|---|---|
| 1 · Capa | Gancho nos 4 critérios. Título curto; subtítulo opcional |
| 2 · Contexto | A situação do público, para ele se reconhecer na primeira linha |
| 3 · Ponto-chave | O que muda de entendimento, numa frase |
| 4 a 7 · Desenvolvimento | Passos, critérios ou mitos e verdades. Cada um com verbo de ação e o efeito prático |
| Penúltimo · Base legal | A regra com a fonte (lei, artigo, súmula ou tema) e, se houver, o prazo |
| Último · Convite | Um convite da lista permitida + identificação (nome, OAB/UF) |

Para cada slide, uma linha de **direção de arte** (foto com respiro, só tipografia, ícone, destaque de número). Escolha das fotos a partir de `base/imagem.md`.

Legenda: linha 1 retoma o gancho com outras palavras; 2 a 5 linhas com o que não coube nos slides; o convite; até 5 hashtags temáticas (sem hashtag de captação como #advogadobarato). Texto alternativo curto de cada slide (acessibilidade).

**Checklist:** 7 a 10 slides; uma ideia por slide; nenhum slide acima de 35 palavras; capa sem saudação; base legal com fonte; último slide com convite permitido e identificação; legenda própria; texto alternativo; trava aprovada.

## Post único (imagem ou frase)

Uma frase forte, de alta identificação, que se sustenta sozinha. Legenda curta que aprofunda e o convite. **Checklist:** a frase passa nos critérios do gancho; sem promessa; legenda com fonte se citar regra.

## Roteiro de vídeo curto (Reels, TikTok, YouTube Shorts) · 30 a 60 segundos

**Escolha o tipo de vídeo** que combina com o tema e com o jeito do advogado (a base diz se ele grava falando ou prefere texto na tela):

| Tipo | Como é | Bom para |
|---|---|---|
| Explicação direta | Advogado fala para a câmera, um tema, 3 pontos | Educar; o formato mais simples de gravar |
| Mito ou verdade | Afirma a crença do público e responde | Desmontar crenças do mapa de empatia |
| N erros comuns | Lista curta de erros e como evitar | Salvamento |
| Resposta da caixinha | Lê uma dúvida do público e responde em tese | Identificação; nunca caso individual |
| O que mudou | Novidade jurídica explicada para o público | Pauta quente do Informativo |
| Bastidor da rotina | Rotina do escritório ou do fórum, sem cliente e sem processo identificável | Proximidade (paridade) |
| Texto na tela | Cenas reais com o texto escrito, sem fala | Quem não quer aparecer falando |
| Sem rosto | Só animação: texto, setas e transições, voz em off opcional (roteiro de cenas abaixo) | Quem não quer aparecer de jeito nenhum; dar vida a um carrossel aprovado |

**Estrutura:**
- **0 a 3 s · Gancho** falado e escrito na tela. Sem "oi, gente". Já entra no assunto.
- **Identificação** em uma frase: quem fala e para quem é o vídeo (o ritual da base, se houver: "toda sexta, um documento que...").
- **Corpo:** 3 a 5 pontos, cada um com verbo de ação e o efeito prático. Indique o que aparece na tela em cada ponto (texto, gesto, cena real, zoom).
- **Base legal** em uma frase, com a fonte na legenda.
- **Convite** da lista permitida, falado e escrito.

**Entregue o roteiro em três camadas:**
1. **Fala** em frases curtas, uma por linha, com marcação de pausa ( / ) e da frase principal (onde a edição dá zoom). Escrito para ser lido no celular como teleprompter.
2. **Tela:** o texto que aparece em cada momento (título, palavras em destaque) e as cenas de apoio, se houver.
3. **Publicação:** texto da capa do vídeo, legenda, sugestão de áudio de biblioteca liberada e a duração estimada da fala (cerca de 2,5 palavras por segundo).

**Guia de gravação** (inclua quando o advogado pedir ou na primeira vez):
- luz de frente, de janela ou ring light; nada de luz forte atrás;
- celular na vertical, na altura dos olhos, câmera traseira se possível;
- áudio: ambiente silencioso, microfone de lapela se tiver;
- gravar cada ponto em um take e repetir à vontade: a edição fica com o último take bom;
- **gravar em lote:** separar 4 a 6 roteiros e gravar todos na mesma sessão, trocando só a camisa ou o ângulo; os vídeos vão para `videos/crus/` com o tema no nome do arquivo, e a Ilha de edição faz o resto.

YouTube Shorts: título curto e curioso. TikTok: legenda curta. Trend só como embalagem do conteúdo jurídico, sem expor a profissão ao ridículo.

**Checklist:** tipo escolhido; gancho nos 3 primeiros segundos; cabe em 60 s de fala; três camadas entregues; nada de caso real nem resultado; ninguém além do advogado identificável; base legal na legenda; convite permitido; trava aprovada.

## Roteiro de vídeo sem rosto (Reels, TikTok, Shorts) · 15 a 45 segundos

Para quem não quer aparecer: a Ilha de edição monta o vídeo só com animação (formato F13), a partir deste roteiro. Nasce de um carrossel aprovado ("transforma o carrossel do inventário em vídeo sem rosto") ou de uma pauta nova. Entregue o roteiro de cenas em JSON, no formato de `edicao-de-video/references/tecnico.md`, seção 6, e um resumo em linhas para o advogado ler.

| Cena | Vem do carrossel | Como escrever |
|---|---|---|
| 1 · A dúvida | capa | a pergunta do público como alguém digitaria na busca, em minúsculas e curta ("inventário tem prazo?") |
| 2 · A regra | ponto-chave e base legal | o trecho **literal** da lei, com "[…]" no que foi omitido; o termo que importa em `destaque`; o termo técnico em `termo`, com a explicação em `explica` e a fonte dela; a fonte da lei no rodapé |
| 3 · Como funciona | desenvolvimento | até 3 passos, cada um com verbo de ação; a ressalva em cinza no passo em que ela vale. Carrossel com 4 ou mais itens: escolha 3 ou proponha dois vídeos |
| 4 · O cuidado ou o prazo | ressalva, prazo ou mito | o aviso em uma frase curta, um número com fonte ou o mito desmontado (nunca um colega) |
| 5 · O fecho | convite | uma chamada da lista permitida (comente, salve, compartilhe) e o @; nome e OAB/UF só a pedido ou se for impulsionar |

Até 7 palavras por bloco: o resto vai para a legenda do post. Sem voz, o vídeo dura o tempo de leitura (a Ilha calcula); acima de 45 s, encurte. Com voz, escreva também a fala, uma frase por linha, para o advogado ler gravando só o áudio no celular, e marque em cada cena a palavra da fala em que cada bloco entra (`na`).

**Checklist:** cinco cenas; lei literal com fonte; termo técnico explicado; ressalva visível na cena; nada de caso, resultado, depoimento, personagem ou conversa simulada; a dúvida é genérica, nunca de um seguidor; convite permitido; **trava aprovada de novo** (encolher o texto do carrossel pode tirar a ressalva).

## Stories (sequência de 3 a 6 telas)

Tela 1 provoca, telas do meio explicam, a última convida (enquete, caixinha de perguntas para pautar conteúdo, link para a peça do feed). Caixinha: respostas em tese, públicas, sem pedir documento e sem chamar para analisar caso.

## LinkedIn (post de texto)

- 900 a 1.400 caracteres, conversacional.
- As 2 primeiras linhas são o gancho (o que aparece antes do "ver mais"): falam do leitor, nunca começam com hashtag.
- Uma frase por linha, linha em branco entre blocos.
- Corpo em lista curta.
- Fecho com pergunta específica que puxa comentário sobre o tema.
- Link, se houver, no primeiro comentário (entregue o comentário pronto).
- 1 a 3 hashtags no fim.
- Nada de post de "conquista" (vitória em processo, cliente novo, valores). Título acadêmico, livro, aula e palestra podem.

## Threads e X

Texto curto, de conversa, uma ideia. Sem lista de hashtags. Cuidado com tom de polêmica e com debate sobre causa de colega.

## Newsletter (só para inscritos)

Assunto (2 opções), abertura em 2 frases, o tema da semana explicado, uma dica prática, um link para a peça do feed, identificação e descadastro. Sem oferta de serviço. **Checklist:** enviada só a quem pediu; sem preço; link de descadastro.

## Artigo ou blog (opcional, se houver site)

Cerca de 800 palavras. O primeiro parágrafo responde à pergunta central em 40 a 60 palavras. Subtítulos como perguntas que o público busca. Uma dica prática no meio. Base legal com fonte. Identificação no fim. Página informativa, sem preço, depoimento ou "especialista" sem título.
