REFS = [
 ("roteiro-e-plano.md", "Fase 1: roteiro e plano", "Texto integral das seções 1.1 e 1.2 do SKILL.md original: regras do roteiro falado, tabela de cara de IA, formato do plano e as duas listas de verificação. Leia antes de escrever o roteiro ou o plano e na revisão de ambos.", [(119,250)]),
 ("construcao-de-capitulos.md", "2.4 Como construir cada capítulo", "Texto integral da seção 2.4 do SKILL.md original: os 10 princípios, a construção de cada capítulo e a lista de verificação do capítulo. Leia antes de construir qualquer capítulo; no modo C, entregue este arquivo inteiro a cada subagente.", [(344,445)]),
 ("temas-ecp.md", "Anexo A: temas da ECP", "Arquivos dos temas `ecp-institucional` e `ecp-noturno`, movidos literalmente do SKILL.md original. Leia na primeira vez que for usar um tema da ECP numa máquina, para criar as pastas em `$WVP/themes/`.", [(526,660)]),
 ("provedor-voz-edge-tts.md", "Anexo B: provedor de voz PT-BR (`scripts/tts-providers/edge-tts.sh`)", "Script movido literalmente do SKILL.md original. Leia na etapa 2.1, ao copiar o provedor de voz para o projeto.", [(663,693)]),
]
TEMPLATE = '''---
name: video-web-ecp
description: "Transforma artigo, apostila ou roteiro em vídeo-apresentação web 16:9 em PT-BR (projeto Vite + React + TypeScript em que cada clique avança uma batida da narração), no padrão visual da ECP/TCE-ES ou em tema próprio, com narração por edge-tts ou voz do Mac e gravação de tela no modo automático. Use quando Fábio disser 'transforma este artigo em vídeo', 'faz uma aula animada sobre…', 'vídeo explicativo da norma' ou 'vídeo web'. Não use para slides estáticos, deck de palestra ou PPTX (use construtor-de-apresentacoes), nem para vídeo com avatar (HeyGen); sem texto de origem, peça o material, porque a skill não inventa conteúdo."
---

{{6-118}}

Resumo do que vale acima de tudo no roteiro: preservar pelo menos 60% do conteúdo (roteiro é reescrita, não resumo; dado, número, nome, data, exemplo e ressalva não se cortam, e se o texto não couber na duração, pergunte se alonga o vídeo ou divide em episódios), sem cara de IA, no idioma do original, com frases de até 20 palavras, gancho nos primeiros 3 segundos e batidas separadas por `---`. O plano define ritmo, conteúdo e densidade, nunca animação: 3 a 8 passos e 30 a 60 segundos por capítulo, banco de informações com 3 ou mais itens com fonte, lista de imagens. Regras completas, formatos e listas de verificação: [references/roteiro-e-plano.md](references/roteiro-e-plano.md).

---

{{253-343}}

### 2.4 Como construir cada capítulo

É vídeo, não slide: palco fixo 1920×1080, um contador global de passos, cada passo ocupa a tela inteira, uma batida = um passo, palco limpo, animação que nasce do conteúdo e nunca mais longa que a fala do passo. Os 10 princípios, o método de construção e a lista de verificação do capítulo estão em [references/construcao-de-capitulos.md](references/construcao-de-capitulos.md); leia antes de construir cada capítulo.

{{446-525}}

## Anexos

| Arquivo | Leia quando |
|---|---|
| [references/temas-ecp.md](references/temas-ecp.md) (Anexo A) | for usar `ecp-institucional` ou `ecp-noturno` pela primeira vez numa máquina |
| [references/provedor-voz-edge-tts.md](references/provedor-voz-edge-tts.md) (Anexo B) | for copiar o provedor de voz PT-BR para o projeto (etapa 2.1) |
| [references/roteiro-e-plano.md](references/roteiro-e-plano.md) | escrever ou revisar roteiro e plano |
| [references/construcao-de-capitulos.md](references/construcao-de-capitulos.md) | construir ou revisar qualquer capítulo |

{{694-698}}
'''
