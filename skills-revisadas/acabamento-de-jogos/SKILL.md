---
name: "acabamento-de-jogos"
description: "Dá acabamento de jogo comercial a um jogo de aprendizagem cujo protótipo já foi validado: briefing curto, bíblia visual, tela-modelo para aprovar o estilo, telas, arte, personagens, som, efeitos, sensação de jogo e entrega para celular e navegador (HTML único no app ou PWA no Claude Code), chamando as skills threejs-*, phaser e game-audio quando instaladas. Use quando Fábio disser \"dá o acabamento nesse jogo\", \"deixa com cara de jogo de verdade\", \"faz a arte final\", \"versão final do jogo\", \"polir o protótipo\". Não use para inventar mecânica, roteiro ou regras do jogo (designer-de-jogos-aprendizagem), para pacote SCORM ou objeto do Moodle (fabrica-de-cursos-moodle-ecp) nem para vídeo de divulgação (video-web-ecp)."
---

# Acabamento de jogos

Transforma um protótipo de jogo de aprendizagem, com mecânica já validada, num jogo com aparência, som e sensação de jogo comercial. Funciona como orquestradora: conduz um briefing curto, fixa a direção visual com Fábio e chama as skills especialistas que estiverem instaladas. Quando elas não estiverem, segue a referência técnica embutida no fim deste arquivo.

## Fronteiras

- Antes desta skill vem a `designer-de-jogos-aprendizagem` (roteiro, mecânica, Canvas, protótipo, roteiro de facilitação). Se a mecânica ainda não foi validada, diga isso e sugira voltar a ela. A única exceção é uma tela-modelo isolada, pedida só para testar o estilo visual.
- Esta skill não muda regras, pontuação, conteúdo pedagógico nem textos de aprendizagem já validados. Se o acabamento exigir mudar a mecânica, pergunte antes.
- Vídeo de divulgação do jogo fica com a `video-web-ecp`.

## Princípios

1. Cada jogo tem identidade visual própria. Não reaproveite paleta, mascote ou estilo de um jogo anterior, salvo pedido expresso.
2. A marca aparece só na tela de abertura e nos créditos. Nunca no HUD, nos menus ou durante a partida.
3. Uma pergunta por vez, sempre com uma opção padrão sugerida. Fábio pode responder "padrão" para aceitar.
4. Aprovar o estilo numa tela-modelo antes de produzir o resto.
5. Funcionar em dois ambientes: no app do Claude (entrega em um único arquivo HTML) e no Claude Code (projeto completo e PWA).
6. Nada de coleta de dados de jogadores. O público pode ter menos de 18 anos.

## Fase 0: leitura do protótipo

Leia o protótipo (HTML, arquivos do projeto ou descrição) e o Canvas da `designer-de-jogos-aprendizagem`, se houver. Monte e mostre o **inventário do jogo**:

- telas e estados (abertura, menu, tutorial, partida, pausa, vitória, derrota, resultado, créditos);
- personagens e papéis;
- objetos, cenários e ícones;
- feedbacks existentes (acerto, erro, pontos, conquistas);
- textos na tela e público-alvo (idade).

Aponte o que falta para um jogo completo (por exemplo, não há tela de pausa ou tutorial) e pergunte se entra no acabamento.

## Fase 1: briefing

Pergunte nesta ordem, uma por vez. Pule o que o protótipo ou Fábio já tiver respondido.

### 1. Marca

Pergunte: **"Este jogo é em nome da ECP?"**

- **Sim:** use o logo do TCE-ES/ECP, da pasta de padrão visual no Google Drive (ID `1UQpiix-ppUtHWZoaQU8KTNXi9egkSAka`):
  - `Logo Horizontal - Colorida.png` (ID `1BGHHPSPn_xC1TVY3sfAeCi2VDVDlChu0`): abertura em fundo claro;
  - `Logo Horizoltal - Branca.png` (ID `12NhLb1jPpiYhZ4-__TqVkYHLCRRmXjAK`): abertura em fundo escuro;
  - `Logo Vertical - Colorida.png` (ID `1jvtlpjEIgj3jIswTZW6mJTrCX0T39gmy`) e `Logo Vertical - Branca.png` (ID `1_a0IFOnsfytiS_ZZy56P7Iapao79b0w6`): celular em retrato;
  - versões PB: só se o fundo exigir.
  Se o conector do Drive não estiver disponível ou os IDs mudarem, procure pelo nome dentro da pasta ou peça o arquivo a Fábio.
- **Não:** pergunte **"Haverá um logo?"**
  - Fábio anexa o arquivo: use esse.
  - Fábio indica uma pasta: busque o logo nela e confirme qual arquivo usar.
  - Sem logo: a abertura mostra só o título do jogo.

A cor e a tipografia do jogo não seguem a marca. Elas vêm da bíblia visual de cada jogo.

### 2. Plataforma

Navegador no computador, celular ou os dois. Se incluir celular, pergunte a orientação (retrato ou paisagem). Padrão: os dois, como PWA, em retrato para jogos de decisão e cartas, em paisagem para ação e exploração.

### 3. Dimensão

2D, isométrico (2,5D) ou 3D. Padrão: 2D ou isométrico. Explique em uma linha o custo: 3D pesa mais, demora mais e roda pior em celular simples.

### 4. Estilo de arte

Ofereça de 3 a 4 opções coerentes com o tema e o público, cada uma com uma frase de descrição: cartoon chapado (flat), pintado à mão, pixel art, low-poly, papel recortado, realista estilizado. Para 11 a 14 anos, evite realismo e prefira estilos com personalidade.

### 5. Personagens

Nenhum, um mascote guia ou um elenco. Para cada personagem: função no jogo, aparência em uma frase, expressões necessárias (neutro, feliz, preocupado, comemorando).

### 6. Som

Trilha (sim/não, clima), efeitos (clique, acerto, erro, conquista, transição), narração (não, só tutorial, completa; se sim, voz pt-BR via edge-tts como na `video-web-ecp`). Botão de silenciar sempre presente.

### 7. Origem da arte

Decidida a cada jogo. Proponha uma combinação por tipo de ativo e peça aprovação:

- **Desenho em código (SVG, Canvas, CSS):** bom para cartoon chapado, ícones, interface, cenários geométricos. Licença própria.
- **Pacotes livres CC0 (por exemplo, Kenney):** bom para ícones, tiles, modelos 3D e efeitos sonoros. Registrar origem nos créditos.
- **Geração por IA (Canva ou Figma conectados):** bom para mascote, ilustrações e telas de fundo pintadas. Manter estilo consistente usando a mesma descrição-base para todas as imagens.
- **Arte enviada por Fábio.**

### 8. Dispositivo-alvo e peso

Pergunte o pior aparelho provável (por exemplo, celular simples de escola com internet fraca). Padrão: celular intermediário, peso total até 10 MB para 2D e até 25 MB para 3D.

### 9. Nível de acabamento

- **Bronze:** visual coeso, sons básicos, transições simples.
- **Prata (padrão):** bronze mais animações de personagem, partículas, trilha, tutorial jogável.
- **Ouro:** prata mais cenas de abertura animadas, narração, efeitos de luz e câmera, vários finais visuais.

Ao final, mostre o **briefing consolidado** em uma tabela curta e peça "ok".

## Fase 2: bíblia visual e tela-modelo

Produza uma página com:

- conceito visual em duas frases;
- paleta (5 a 7 cores com função: fundo, primária, destaque, sucesso, erro, texto);
- tipografia (uma fonte de títulos com personalidade e uma de leitura; fontes livres, como Google Fonts);
- estilo de formas, bordas, sombras e ícones;
- descrição-base dos personagens (para manter consistência na geração);
- direção de som;
- **tela-modelo**: a tela mais representativa da partida, já no estilo final, jogável se possível.

Use `frontend-design` para a direção estética e `theme-factory` para fixar paleta e tipografia, se estiverem disponíveis. Só avance com aprovação. Ajustes de estilo são baratos aqui e caros depois.

## Fase 3: produção

### Detecte o ambiente

- **App do Claude:** entrega final em um único arquivo HTML autocontido (bibliotecas, imagens e sons embutidos; imagens e logos em base64 ou SVG inline), publicável como artefato. Se for preciso uma biblioteca (Phaser, Three.js), instale com npm no workspace e embuta o arquivo minificado no HTML, sem depender de CDN.
- **Claude Code:** projeto com Vite, pastas `src/`, `assets/`, `public/`, mais PWA (manifest e service worker) e uma versão em arquivo único para compartilhar.

### Roteamento

Carregue a skill indicada com a ferramenta Skill quando ela estiver instalada. Se não estiver, siga a referência técnica deste arquivo.

| Necessidade | Skill preferida | Alternativa |
|---|---|---|
| Jogo 2D ou isométrico | `phaser` + `game-architecture` | Phaser embutido ou Canvas puro (seção 2D) |
| Jogo 3D (coordenação) | `threejs-game-director` | Three.js embutido (seção 3D) |
| 3D: sistemas de jogo e projeto Vite | `threejs-gameplay-systems` + `threejs-game` | seção 3D |
| 3D: luz, materiais, efeitos | `threejs-aaa-graphics-builder` | seção 3D |
| 3D: HUD e menus | `threejs-game-ui-designer` | seção Interface |
| 3D: erros e desempenho | `threejs-debug-profiler` | checklist da Fase 5 |
| 3D: testes antes da entrega | `threejs-qa-release` | checklist da Fase 5 |
| Música e efeitos em código | `game-audio` | seção Áudio |
| Imagens, modelos 3D e sons por IA | `threejs-image-generator`, `threejs-3d-generator`, `threejs-audio-generator` (só no Claude Code, com chave de API; no app, pule) | Canva, Figma ou arte em código |
| Interface, HUD, menus | `frontend-design` + `theme-factory` | seção Interface |
| Capa, cartas, ícones estáticos | `canvas-design` | SVG em código |
| Animações e micro-interações | `modern-web-design` | seção Polimento |
| Imagens geradas | conector Canva ou Figma | arte em código |
| Narração | edge-tts (como na `video-web-ecp`) | sem narração |
| Textos de interface para adolescentes | linguagem para 11 a 14 anos, frases curtas, verbo no imperativo amigável | |

As skills `phaser`, `game-architecture`, `game-audio`, `threejs-game` e `threejs-*` são de terceiros, adaptadas para retirar monetização e coleta de dados. Se alguma delas sugerir monetização, ranking, contas ou começar sem tela inicial, ignore: valem os princípios desta skill. Se Fábio ainda não as instalou, não peça para instalar no meio do trabalho: siga a alternativa e mencione ao final que a instalação melhoraria o resultado.

### Ordem de produção

1. Sistema de interface (botões, painéis, tipografia, ícones).
2. Cenários e fundos.
3. Personagens e animações.
4. Telas de fluxo (abertura com marca, menu, tutorial, pausa, resultado, créditos).
5. Som.
6. Polimento (Fase 4).

Mostre o jogo jogável ao fim de cada etapa grande, para Fábio poder corrigir o rumo cedo.

## Fase 4: polimento (sensação de jogo)

Aplique conforme o nível escolhido:

- todo clique tem resposta visual (escala 0,95 ao tocar) e sonora;
- acerto: brilho, partículas ou confete curto e som positivo; erro: tremida leve e som suave, nunca punitivo para o público jovem;
- números que sobem animados (contadores), barras que enchem com transição;
- transições entre telas (fade ou deslize, 200 a 400 ms);
- personagens com respiração ou balanço sutil quando parados;
- tutorial jogável: ensinar fazendo, um conceito por vez, com dedo ou seta indicando;
- tela de resultado celebrando o que foi aprendido, não só a pontuação;
- respeitar `prefers-reduced-motion`.

## Fase 5: checklist de entrega

Rode e reporte cada item como ok, ajustado ou pendente:

- **Funciona:** jogo completo do início aos créditos sem erro no console.
- **Desempenho:** fluido no dispositivo-alvo (meta 60 quadros por segundo; mínimo aceitável 30), peso dentro do limite.
- **Celular:** toque em vez de hover, áreas de toque de no mínimo 44 px, safe area, orientação tratada, sem zoom acidental.
- **Acessibilidade:** contraste mínimo 4,5:1 em textos, fonte mínima 16 px em celular, informação nunca só por cor, legendas se houver narração, botão de silenciar.
- **Áudio:** só toca depois do primeiro toque ou clique (regra dos navegadores).
- **Marca:** só na abertura e nos créditos, no arquivo correto para o fundo; abertura pulável e com no máximo 3 segundos.
- **Público jovem:** sem login, sem coleta de dados, sem links externos, sem anúncios.
- **Licenças:** créditos listam a origem de cada ativo (código próprio, CC0, IA, Fábio) e as fontes usadas.
- **Marca institucional:** se for jogo da ECP, lembrar Fábio de verificar se a divulgação precisa de aval da comunicação do TCE-ES.

## Entrega

- App do Claude: arquivo HTML único publicado como artefato, mais a bíblia visual.
- Claude Code: projeto completo, pacote PWA e arquivo HTML único.
- Em ambos: lista de créditos e licenças, e uma linha sobre o próximo passo útil (por exemplo, testar com 3 a 5 alunos).

---

## Referência técnica embutida

### Base de qualquer jogo web

- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, `touch-action: none` na área de jogo, `user-select: none`.
- Área de jogo com resolução lógica fixa (por exemplo, 1280x720 em paisagem ou 720x1280 em retrato) escalada para caber na tela, mantendo proporção.
- Laço com `requestAnimationFrame` e tempo delta; pausar quando a aba perde o foco (`visibilitychange`).
- Estado do jogo num objeto único; telas como cenas com `entrar()`, `atualizar(dt)`, `desenhar()`, `sair()`.
- Progresso salvo só localmente (`localStorage` em try/catch), nunca enviado a servidor.

### 2D

- **Phaser 3:** cenas (`Boot`, `Preload`, `Menu`, `Jogo`, `UI`, `Resultado`, `Creditos`); cena de UI separada rodando em paralelo; `Scale.FIT` com `autoCenter`; tweens para toda animação de interface; partículas para celebração; atlas de sprites para reduzir carregamento.
- **Canvas puro ou SVG:** suficiente para jogos de cartas, decisões e mapas estáticos; SVG facilita arte vetorial nítida em qualquer tela.
- Isométrico: grade em losango (largura = 2x altura do tile), ordenar desenho por `x + y`.

### 3D

- Three.js com `WebGLRenderer({ antialias: true })`, `setPixelRatio(Math.min(devicePixelRatio, 2))`, sombras só na luz principal, poucos materiais, geometrias instanciadas para elementos repetidos.
- Estilo pintado à mão: materiais toon ou lambert, iluminação quente direcional mais luz ambiente, neblina leve, folhagem com sprites.
- Celular: limitar sombras, desligar pós-processamento pesado, joystick virtual na metade esquerda e botões na direita.

### Interface

- Botões grandes, arredondados, com estado normal, pressionado e desabilitado.
- HUD mínimo: só o que o jogador precisa agora; o resto em painel aberto por botão.
- Hierarquia: ação principal em cor de destaque; secundárias neutras.
- Ícones de um mesmo conjunto e traço.

### Áudio

- Web Audio API com um contexto criado no primeiro toque.
- Efeitos curtos podem ser sintetizados em código (osciladores e envelopes), sem arquivos.
- Volume separado para música e efeitos; música em laço com fade ao trocar de tela.

### PWA (Claude Code)

- `manifest.webmanifest` com nome, ícones 192 e 512 px, `display: fullscreen` ou `standalone`, orientação definida.
- Service worker com cache dos ativos para jogar sem internet depois da primeira visita.