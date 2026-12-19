---
name: video-web-ecp
description: "Transforma artigo, apostila ou roteiro em vídeo-apresentação web 16:9 em PT-BR (projeto Vite + React + TypeScript em que cada clique avança uma batida da narração), no padrão visual da ECP/TCE-ES ou em tema próprio, com narração por edge-tts ou voz do Mac e gravação de tela no modo automático. Use quando Fábio disser 'transforma este artigo em vídeo', 'faz uma aula animada sobre…', 'vídeo explicativo da norma' ou 'vídeo web'. Não use para slides estáticos, deck de palestra ou PPTX (use construtor-de-apresentacoes), nem para vídeo com avatar (HeyGen); sem texto de origem, peça o material, porque a skill não inventa conteúdo."
---

# Vídeo Web ECP

Adaptação em português, para a Escola de Contas Públicas (ECP/TCE-ES), da skill
`web-video-presentation` (ConardLi/garden-skills, licença MIT). A skill transforma
um texto em uma página web 16:9 que parece vídeo: cada clique avança uma batida
da narração, cada passo ocupa a tela inteira e, com o áudio gerado, o modo
automático permite gravar a tela de uma vez só, com som e imagem sincronizados.

Produto final: projeto Vite + React + TypeScript, um MP3 por passo e,
depois da gravação de tela, o vídeo.

## Quando usar

- Fábio entrega um artigo, apostila, trecho de livro ou roteiro e pede um vídeo
- Aulas animadas para cursos da ECP (EAD, abertura de curso, explicação de norma)
- Divulgação institucional (novo curso, pós-graduação, Inventário de Competências)
- Conteúdo de produtividade da marca pessoal (aí usar tema próprio, não o da ECP)

Não usar para vídeo com avatar (isso é HeyGen) nem para slides estáticos
(isso é a skill de apresentações).

Se Fábio pedir um vídeo sem mandar texto, perguntar pelo material. A skill não
inventa o conteúdo.

---

## Ambiente necessário

Esta skill roda código. Funciona no Claude Code (Mac do Fábio) ou numa sessão
com shell no computador dele. No chat do celular, só a Fase 1 (roteiro e plano)
é viável; avisar isso antes de começar.

Pré-requisitos no Mac (checar com `command -v`; instalar o que faltar com aviso):

| Ferramenta | Para quê | Instalação |
|---|---|---|
| Node.js + npm | projeto web | `brew install node` |
| git | baixar o motor da skill | já vem com as Command Line Tools |
| edge-tts | voz PT-BR gratuita | `brew install pipx && pipx ensurepath && pipx install edge-tts` |
| ffmpeg | só se usar a voz do Mac (`say`) | `brew install ffmpeg` |

Observação de hardware: o MacBook Neo (A18 Pro, 8 GB) roda bem o servidor de
desenvolvimento e o edge-tts. Evitar abrir dezenas de abas durante a gravação.

### Motor da skill (uma vez por máquina)

Os modelos de código, os temas e os scripts vêm do repositório original,
fixado num commit conhecido:

```bash
mkdir -p ~/ferramentas && cd ~/ferramentas
git clone https://github.com/ConardLi/garden-skills.git
cd garden-skills && git checkout 08150e750bdc8c8dc452fb43c8ef5221b71c4308
```

A partir daqui, `$WVP` = `~/ferramentas/garden-skills/skills/web-video-presentation`.
Se a pasta já existir, não clonar de novo.

Os documentos de referência do repositório estão em chinês. Esta SKILL.md
substitui `SCRIPT-STYLE.md`, `OUTLINE-FORMAT.md` e `CHAPTER-CRAFT.md` para
uso em português. Consultar o original só para detalhes de código
(`$WVP/references/THEMES.md`, `$WVP/references/EXAMPLES/`).

---

## Fluxo geral

```
Fase 1   Roteiro (roteiro.md) + plano (plano.md), feitos juntos
   ▼
[Parada 1] Fábio confirma 5 coisas: roteiro, plano, tema, imagens, modo
   ▼
Fase 2   Página web: capítulo 1 completo → [Parada 2] aprovação → demais capítulos
   ▼
[Parada 3] Gerar áudio? Qual voz?
   ▼
Fase 3   Áudio (opcional)
   ▼
Fase 4   Gravação de tela e entrega
```

Estrutura de pastas (no diretório de trabalho escolhido por Fábio, de
preferência dentro do Drive sincronizado, em 2.PROJETOS/ECP ou 2.PROJETOS/Conteúdo):

```
<nome-do-video>/
├── artigo.md        # texto original do Fábio (nunca apagar: é a fonte dos detalhes da tela)
├── roteiro.md       # narração falada, dividida em batidas
├── plano.md         # capítulos, passos, banco de informações, lista de imagens
└── presentation/    # projeto Vite + React + TS
    └── src/chapters/<NN>-<id>/
        ├── <Capitulo>.tsx
        ├── <Capitulo>.css
        └── narrations.ts   # fonte única do número de passos e do texto do áudio
```

Regra central: `narrations.ts` é a fonte única. O maior `N` em
`if (step === N)` no `.tsx`, mais 1, tem de ser igual a `narrations.length`.
Isso mantém roteiro, plano, código e áudio alinhados.

### Revisão obrigatória de cada entrega

Roteiro, plano e cada capítulo passam por revisão antes de serem mostrados a
Fábio. Ordem de preferência: (1) subagente revisor independente, que recebe o
arquivo, a lista de verificação da seção correspondente e o contexto;
(2) revisão própria, item por item, sem leitura superficial. Corrigir o que
falhar e só então relatar: o que foi feito, resultado da revisão e o que mudou.
Relatar falhas sem corrigir não vale.

---

## Fase 1: roteiro e plano

Resumo do que vale acima de tudo no roteiro: preservar pelo menos 60% do conteúdo (roteiro é reescrita, não resumo; dado, número, nome, data, exemplo e ressalva não se cortam, e se o texto não couber na duração, pergunte se alonga o vídeo ou divide em episódios), sem cara de IA, no idioma do original, com frases de até 20 palavras, gancho nos primeiros 3 segundos e batidas separadas por `---`. O plano define ritmo, conteúdo e densidade, nunca animação: 3 a 8 passos e 30 a 60 segundos por capítulo, banco de informações com 3 ou mais itens com fonte, lista de imagens. Regras completas, formatos e listas de verificação: [references/roteiro-e-plano.md](references/roteiro-e-plano.md).

---

## Parada 1: alinhar 5 pontos (obrigatória)

Depois de revisar roteiro e plano, parar e mostrar:

```
Plano pronto.
  📄 artigo.md   (original preservado)
  📄 roteiro.md  <P> palavras, cerca de <T> min
  📄 plano.md    <N> capítulos / <K> passos

Capítulos:
  1. <id>  <título>  <S> passos  ~<T>s
  ...

Preciso da sua confirmação em 5 pontos:
  1. Roteiro: algum ajuste?
  2. Plano: a divisão e o ritmo estão bons?
  3. Tema: sugiro <tema> porque <motivo>. Outras opções: ...
  4. Imagens: <lista resumida>. a) você envia  b) busco no Drive (logos e
     timbrado ficam na base de conhecimento)  c) deixo marcadores no lugar
  5. Modo de construção depois do capítulo 1:
     A) capítulo a capítulo, com aprovação a cada um (padrão)
     B) todos em sequência e aprovação no fim
     C) em paralelo com subagentes (mais rápido; estilos variam um pouco)
```

Sem tema definido, não seguir. Se Fábio disser "escolhe você", usar a primeira
sugestão e dizer qual foi e por quê.

### Temas

| Uso | Tema |
|---|---|
| Conteúdo institucional da ECP, cursos, normas | `ecp-institucional` (claro, padrão) |
| Abertura solene, evento, vídeo curto de divulgação | `ecp-noturno` (escuro) |
| Conteúdo da marca pessoal (produtividade, Vire o Jogo) | temas do repositório: `warm-keynote`, `paper-press`, `bold-signal` |
| Explicação técnica, processos, sistemas | `blueprint`, `swiss-ikb` |

Para ver todos: `bash $WVP/scripts/scaffold.sh --list-themes`.

Os temas da ECP não existem no repositório. Na primeira vez, criar as pastas
`$WVP/themes/ecp-institucional/` e `$WVP/themes/ecp-noturno/` com os arquivos
do Anexo A. As cores azul-marinho e dourado são uma aproximação do padrão
TCE-ES; se o manual de marca na base de conhecimento do Drive trouxer os
códigos oficiais, substituir os hex e avisar Fábio.

---

## Fase 2: página web

### 2.1 Criar o projeto

```bash
bash $WVP/scripts/scaffold.sh ./presentation --theme=<tema>
rm -rf presentation/src/chapters/01-example
```

Remover a importação e o item `EXAMPLE_CHAPTER` de
`presentation/src/registry/chapters.ts`. Copiar o provedor de voz em
português (Anexo B) para `presentation/scripts/tts-providers/edge-tts.sh`.

Rodar `npm run dev` dentro de `presentation/` e informar o endereço exibido.

### 2.2 Capítulo 1 completo e aprovação (obrigatória)

O capítulo 1 sai completo (ritmo, visual e imagens reais ou marcadores), nunca
como esboço. Ele é a âncora do projeto: expõe cedo qualquer problema de tema,
fonte ou abordagem, quando corrigir é barato.

Depois de construir e revisar, parar:

```
Capítulo 1 (<id>) pronto em <endereço>.
Confira:
  □ O visual combina com o tema e com a ECP?
  □ O ritmo está bom? Algum passo rápido ou vazio demais?
  □ As animações nascem do conteúdo ou são só entradas genéricas?
  □ A tela traz detalhes do artigo além do que a narração fala?
  □ Algo com cara de IA (degradê roxo, emoji, borda colorida, dado inventado)?
Diga o que ajustar ou "continua".
```

### 2.3 Demais capítulos

Seguir o modo escolhido (A, B ou C). Fábio pode trocar de modo a qualquer
momento. No modo C, cada subagente recebe: a seção do capítulo no plano
(com banco de informações), o trecho correspondente do artigo, esta seção
2.4 inteira, o `theme.json` do tema e o código do capítulo 1 como referência
de estilo de código (não de visual). Regras para o subagente: prefixo de CSS
próprio do capítulo, não mexer em `chapters.ts`, rodar `npx tsc --noEmit` ao fim.

### 2.4 Como construir cada capítulo

É vídeo, não slide: palco fixo 1920×1080, um contador global de passos, cada passo ocupa a tela inteira, uma batida = um passo, palco limpo, animação que nasce do conteúdo e nunca mais longa que a fala do passo. Os 10 princípios, o método de construção e a lista de verificação do capítulo estão em [references/construcao-de-capitulos.md](references/construcao-de-capitulos.md); leia antes de construir cada capítulo.

### 2.5 Mudou o número de passos ou capítulos?

Ao adicionar, remover ou reordenar capítulos, ou mudar o tamanho de algum
`narrations.ts`, incrementar `STORAGE_KEY` em
`presentation/src/hooks/useStepper.ts` (ex.: `presentation-cursor-v4` para `-v5`).

---

## Parada 3: áudio (obrigatória)

```
Página pronta: <N> capítulos, <K> passos, em <endereço>.
Quer gerar a narração para gravar no modo automático?
  1) edge-tts, vozes neurais PT-BR gratuitas (recomendado)
     pt-BR-AntonioNeural (masculina) ou pt-BR-FranciscaNeural (feminina)
  2) Voz do Mac (Luciana Premium), offline; precisa de ffmpeg
  3) Sua própria voz: você grava cada trecho, ou usa um clone no VoiceStudio
  4) Sem áudio: grava clicando e narra na edição
```

## Fase 3: áudio

```bash
cd presentation
npm run extract-narrations     # gera audio-segments.json
```

Mostrar a Fábio o `audio-segments.json` para conferir textos e divisão antes
de gerar. Depois:

```bash
# edge-tts (padrão PT-BR)
PRESENTATION_TTS=edge-tts PRESENTATION_TTS_VOICE=pt-BR-AntonioNeural npm run synthesize-audio

# voz do Mac
PRESENTATION_TTS=say PRESENTATION_TTS_VOICE=Luciana npm run synthesize-audio
```

Para usar a voz do Mac, copiar o trecho `say.sh` de
`presentation/scripts/tts-providers/README.md` para
`presentation/scripts/tts-providers/say.sh` e trocar o padrão `Tingting` por `Luciana`.

Voz própria ou VoiceStudio: gerar um arquivo por linha do `audio-segments.json`
e salvar exatamente no caminho do campo `audio` (`public/audio/<id>/<n>.mp3`).

Ao terminar, informar: onde ficaram os arquivos, total de trechos e trechos com
duração fora do esperado (longo demais = dividir o passo; curto demais = texto
ralo). Ouvir os 3 primeiros com Fábio para validar pronúncia de siglas.

## Fase 4: gravação e entrega

Com áudio:
1. Navegador em tela cheia, endereço `<endereço>/?auto=1`
2. Aparece "Press SPACE to start"
3. Iniciar a gravação de tela (Cmd+Shift+5 ou QuickTime, janela do navegador)
4. Apertar espaço uma vez; o vídeo roda sozinho até o fim
5. Parar a gravação e cortar começo e fim

Sem áudio: abrir o endereço normal, recarregar a página, gravar avançando com
clique ou seta e narrar na edição (CapCut, iMovie ou DaVinci Resolve).

Sugestão final: salvar roteiro e plano com a skill `acervo`, se Fábio quiser.

---

## Ajustes pedidos depois

Primeiro identificar a camada (ritmo, visual, conteúdo ou código) e mexer só no
menor trecho necessário. Não refazer o capítulo inteiro por um ajuste pontual.

| Pedido | Onde mexer |
|---|---|
| "Esse passo está corrido" | dividir o passo ou alongar a fala |
| "Tela vazia" | puxar mais itens do banco de informações / artigo |
| "Parece slide" | trocar texto por demonstração visual; tirar elementos fixos |
| "Animação cortada no automático" | animação mais curta que a fala |
| "A voz pronunciou errado" | grafia fonética só em `narrations.ts` e gerar de novo aquele trecho |

---

## Anexos

| Arquivo | Leia quando |
|---|---|
| [references/temas-ecp.md](references/temas-ecp.md) (Anexo A) | for usar `ecp-institucional` ou `ecp-noturno` pela primeira vez numa máquina |
| [references/provedor-voz-edge-tts.md](references/provedor-voz-edge-tts.md) (Anexo B) | for copiar o provedor de voz PT-BR para o projeto (etapa 2.1) |
| [references/roteiro-e-plano.md](references/roteiro-e-plano.md) | escrever ou revisar roteiro e plano |
| [references/construcao-de-capitulos.md](references/construcao-de-capitulos.md) | construir ou revisar qualquer capítulo |

---

Crédito: método e motor de código de `web-video-presentation`, por ConardLi
(github.com/ConardLi/garden-skills), licença MIT.
