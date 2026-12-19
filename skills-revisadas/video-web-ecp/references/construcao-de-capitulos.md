# 2.4 Como construir cada capítulo

Texto integral da seção 2.4 do SKILL.md original: os 10 princípios, a construção de cada capítulo e a lista de verificação do capítulo. Leia antes de construir qualquer capítulo; no modo C, entregue este arquivo inteiro a cada subagente.

### 2.4 Como construir cada capítulo

**É vídeo, não slide.** Quem assiste precisa sentir que está vendo um vídeo:
sem cabeçalho, rodapé, número de página ou faixa de marca; texto grande;
elementos aparecendo conforme a narração avança.

**Os 10 princípios**

1. Palco fixo 16:9 de 1920×1080, escalado; sem layout responsivo.
2. Um contador global de passos; o capítulo é função pura do passo, sem timers.
3. Cada passo ocupa a tela inteira: `if (step === N) return <Cena />`.
4. Uma batida da narração = um passo = uma ideia em foco.
5. Controles escondidos (barra de progresso só aparece ao passar o mouse embaixo).
6. Palco limpo: sem cabeçalho, rodapé, paginação ou logotipo fixo.
7. Animação nasce do conteúdo: primeiro procurar o movimento que a ideia tem
   (algo cresce, compara, encadeia, filtra); só sem isso usar uma entrada simples.
   Movimento contínuo (pulsar, brilho respirando) com muita parcimônia.
8. Listas aparecem item por item: 1 item = 1 passo. Ao falar do segundo, o
   primeiro fica esmaecido como contexto e o segundo acende.
9. Um tema só no vídeo todo; cores e fontes sempre por variáveis do tema.
10. Duas fontes: o roteiro define ordem e ritmo; o artigo define a densidade da
    tela. A tela deve trazer mais informação que a fala (dados, fonte da norma,
    data, exemplo), puxada do banco de informações e do trecho do artigo.

**Demonstração visual obrigatória.** Todo capítulo tem pelo menos 1 ou 2
elementos animados em CSS, SVG, Canvas ou JS. Capítulo só com texto volta para
refazer. Ideias que funcionam bem em conteúdo da ECP:

- fluxo de processo com etapas acendendo e setas se desenhando (ETP → TR → edital)
- linha do tempo de prazos legais
- barras ou números crescendo (vagas, horas de capacitação, execução orçamentária)
- comparação dividida ao meio (antes × depois, Lei 8.666 × Lei 14.133)
- trecho de norma com o termo-chave destacado por um marcador que passa
- simulação de tela de sistema (e-TCEES, formulário, planilha) ou de conversa com IA
- árvore de pastas, organograma, mapa de competências se montando

**Estética de vídeo**

- Texto principal com 80 px ou mais; nada de fonte miúda nem parágrafo longo na tela
- Muito espaço em branco; margem segura de 80 px nas bordas
- Em cada passo, só 1 a 3 elementos: uma frase-chave, um número, uma comparação,
  mais a demonstração visual
- Animações limpas, que param e não disputam atenção; o impacto vem da ideia,
  não de velocidade ou piscadas

**Cara de IA visual: proibido**

- Degradê roxo, rosa ou azul-violeta na diagonal
- Cartão arredondado com borda lateral colorida
- Botão em degradê, pílulas arredondadas
- Emoji como ícone
- Dado, logotipo, depoimento ou número de alunos inventado
- A mesma animação de entrada em todos os passos
- Efeito permanente (zoom lento, brilho pulsando) em todo passo
- Selo ou numeração no canto de toda tela

Faltou imagem? Usar marcador honesto: um cartão na proporção real com o texto
"imagem 16:9: <descrição>". Nunca preencher com emoji, imagem genérica ou
número inventado. Logotipos da ECP/TCE-ES só se vierem da base de conhecimento.

**Regras de código**

- Cores só por variáveis: `--shell`, `--surface`, `--surface-2`, `--surface-3`,
  `--text`, `--text-2`, `--text-mute`, `--text-faint`, `--rule`, `--accent`,
  `--accent-soft`, `--accent-glow`. Nada de hex, rgb ou nome de cor no capítulo.
- Fontes só por variáveis: `--font-display-en`, `--font-display-cn`,
  `--font-body`, `--font-mono`. (Nos temas ECP, todas apontam para Arial.)
- Usar as classes do tema sem redefini-las: `.hero-num`, `.rule`, `.card`, `.stage-frame`.
- Tamanho de fonte, espaçamento, duração e curva de animação: livres no capítulo.
  Tema claro e institucional pede movimento sóbrio; não usar 200 ms frenéticos.
- Animação por CSS keyframes, nunca `setTimeout`/`setInterval`.
- Elemento clicável dentro do capítulo leva `data-no-advance`.
- Cada capítulo isolado: pasta própria, prefixo de CSS próprio (`.ab-`, `.et-`...),
  sem importar de outro capítulo.
- `narrations.ts` obrigatório: um texto por passo, fiel ao trecho do roteiro
  (pode ajustar pontuação para a voz soar bem; não pode perder termo, número ou
  citação). Passo sem fala usa `""`.
- Duração da animação de cada passo ≤ duração da fala daquele passo
  (palavras ÷ 2,5 s). No modo automático, o passo avança quando o áudio acaba;
  animação mais longa é cortada. Se não couber: alongar a fala, dividir o passo
  ou acelerar a animação.
- Siglas e números na narração escritos como devem ser falados quando a voz
  errar: "ECP" pode precisar virar "é cê pê"; "14.133" pode virar
  "quatorze mil cento e trinta e três". Ajustar só em `narrations.ts`, nunca na tela.

**Lista de verificação de cada capítulo**

- [ ] 1 ou 2+ demonstrações visuais animadas
- [ ] Movimentos diferentes entre os passos (não a mesma entrada em todos)
- [ ] Texto grande, respiro generoso, cores agradáveis
- [ ] Listas item por item, 1 item = 1 passo
- [ ] Tela traz detalhes do artigo além da fala
- [ ] Nada da lista de cara de IA visual
- [ ] Imagens ausentes como marcadores, informadas ao Fábio
- [ ] Sem cabeçalho, rodapé, paginação ou logotipo fixo
- [ ] Cores e fontes só por variáveis; classes do tema usadas
- [ ] `npx tsc --noEmit` sem erros
- [ ] Prefixo de CSS próprio; nenhuma importação de outro capítulo
- [ ] `narrations.length` = maior `step` usado + 1
- [ ] Narração fiel ao roteiro (termos, números e citações preservados)
- [ ] Nenhuma animação mais longa que a fala do seu passo
