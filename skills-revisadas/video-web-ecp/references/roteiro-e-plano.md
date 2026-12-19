# Fase 1: roteiro e plano

Texto integral das seções 1.1 e 1.2 do SKILL.md original: regras do roteiro falado, tabela de cara de IA, formato do plano e as duas listas de verificação. Leia antes de escrever o roteiro ou o plano e na revisão de ambos.

### 1.1 Roteiro (`roteiro.md`)

Converte o texto escrito em fala natural em português do Brasil. Se as skills
`voz-do-fabio` ou `humanizador-portugues` estiverem disponíveis, aplicá-las na
revisão do roteiro, pois a narração representa o Fábio ou a ECP.

**Três regras que valem acima de tudo** (se uma falhar, refazer o roteiro):

1. **Preservar pelo menos 60% do conteúdo.** Roteiro é reescrita, não resumo.
   Pode cortar repetição, preâmbulo e fecho protocolar. Não pode cortar dado,
   número, nome, data, exemplo, etapa de raciocínio, exceção ou ressalva.
   Para norma (ex.: Lei 14.133/21), manter o número do artigo e o comando
   essencial. Se o texto for longo demais para a duração desejada, avisar:
   "o texto tem X palavras; com 60% preservado, o vídeo fica em torno de Y
   minutos. Prefere alongar o vídeo ou dividir em episódios?". Nunca cortar
   por conta própria e entregar como se estivesse completo.
2. **Sem cara de IA** (detalhes abaixo).
3. **Manter o idioma do original.** Texto em português gera roteiro em
   português; termos técnicos e nomes próprios ficam como estão.

**Forma**

- Linguagem falada, formal sem ser engessada. Nada de "outrossim",
  "destarte", "no que tange", "cumpre salientar". Ler em voz alta: se soa
  como ofício, reescrever.
- Frases curtas: até 20 palavras. Quebrar períodos longos.
- Falar com quem assiste: "você", "a gente", "vamos ver". Evitar "o
  servidor deverá", "o usuário pode".
- Abertura com gancho nos primeiros 3 segundos: uma pergunta concreta, um
  contraste ("antes levava três semanas; agora, dois dias") ou um benefício
  claro. Proibido abrir com "Olá, pessoal, no vídeo de hoje..." ou
  "Neste vídeo vamos abordar...".
- Uma ideia por batida, separadas por `---` em linha própria. Cada bloco
  entre `---` vira um passo da tela.
- Números: manter os que são o ponto principal ("de 12 para 3 etapas") e
  traduzir em sensação os que são acessórios, deixando o número original no
  banco de informações do plano.
- Exemplos concretos, de preferência do dia a dia da administração pública
  ou da experiência do Fábio ("no último credenciamento de instrutores...").
- Sem travessão (padrão TCE-ES), sem emoji, sem parênteses explicativos
  (parêntese não se fala), sem "conforme o documento X" com título completo.

**Cara de IA: apagar sempre**

| Padrão | Exemplos a evitar | O que fazer |
|---|---|---|
| Empatia de fachada | "Eu sei que você anda preocupado com...", "Você também se sente assim?" | Abrir com fato ou gancho |
| Profundidade falsa | "Na verdade, é justamente o contrário...", "E é exatamente por isso que..." | Tirar a moldura; se a ideia ficar banal, trocar a ideia |
| Autopromoção | "Preste muita atenção agora", "Isso vai mudar sua forma de pensar" | Dizer direto |
| Bordões | "Em resumo", "No fim das contas", "Basicamente", "Vale ressaltar", "Espero ter ajudado" | Cortar ou fechar com ação concreta ("as inscrições estão no portal da ECP") |
| Tríades em série | "Mais rápido, mais simples, mais eficiente" | Ficar com o item mais informativo ou trocar por exemplo |
| Conectores de roteiro | "Primeiro... segundo... por fim", "Agora vamos para a segunda parte" | Transição natural ("tem mais um ponto") |

Teste final de cada frase: uma pessoa real diria isso em voz alta?

**Lista de verificação do roteiro**

- [ ] Roteiro tem pelo menos 60% das palavras do original (ignorando títulos e marcação)
- [ ] Todo dado, nome, data, artigo de lei e exemplo do original aparece
- [ ] Gancho nos primeiros 3 segundos, sem apresentação protocolar
- [ ] Nenhuma frase acima de 20 palavras
- [ ] Nenhum padrão da tabela de cara de IA
- [ ] Sem travessão, emoji, parênteses, títulos ou numeração no texto falado
- [ ] Batidas separadas por `---`, uma ideia em cada

### 1.2 Plano (`plano.md`)

O plano define ritmo, conteúdo e densidade de informação. **Não define
animação** (nem tipo, nem duração, nem técnica): isso é decidido na hora de
construir cada capítulo, a partir do conteúdo. Plano que fixa animação
transforma a construção em tradução mecânica.

Ritmo de fala em português: cerca de 150 palavras por minuto (2,5 palavras
por segundo). Estimativa de cada passo = palavras ÷ 2,5.

Formato:

````markdown
# Plano do vídeo

> **Tema**: `<id-do-tema>` (escolhido na Parada 1)
> **Duração total**: cerca de <M> min <S> s (<P> palavras ÷ 150 por minuto)
> **Capítulos**: <N> capítulos / <K> passos

---

## 1. <id> · <título do capítulo> (<S> passos · ~<T>s)

**Banco de informações** (detalhes do artigo para enriquecer a tela):
- Número: <dado> · fonte: artigo §<x>
- Citação: <trecho curto> · fonte: artigo §<x>
- Caso: <exemplo> · fonte: artigo §<x>

**Passos**:
- passo 1 (~Ts) · <o que aparece na tela, em uma linha>
- passo 2 (~Ts) · ...

Trecho da narração:
> <1 a 3 frases do roteiro>

---

## Lista de imagens

### 1. <id>
- ✓ <imagem> (<caminho>)
- ⚠️ <imagem> (pendente)
````

Regras:

- `id` do capítulo: minúsculas, sem acento, com hífen (`abertura`,
  `etapas-do-etp`). Vira nome de pasta e de pasta de áudio.
- 3 a 8 passos por capítulo; 30 a 60 segundos por capítulo; um assunto por capítulo.
- Fronteira de capítulo = onde quem narra mudaria de assunto ou de tom.
- Cada passo: uma linha só. Se precisar de mais, dividir o passo.
- Banco de informações com pelo menos 3 itens por capítulo, cada um com fonte.
  Sem artigo original, listar elementos visuais que deixem a tela mais densa
  que a fala (comparações, cronologias, metadados).
- Logotipo da ECP/TCE-ES: só nos capítulos de abertura e encerramento, nunca
  como marca fixa em todas as telas.

**Lista de verificação do plano**

- [ ] Nenhum passo descreve animação, técnica ou duração de efeito
- [ ] Única duração escrita é o `(~Ts)` de fala de cada passo
- [ ] Todo capítulo tem banco de informações com 3+ itens e fonte
- [ ] Soma dos passos ≈ duração total declarada (diferença menor que 10%)
- [ ] 3 a 8 passos e 30 a 60 s por capítulo
- [ ] Lista de imagens por capítulo, com ✓ e ⚠️
- [ ] Trechos de narração sem títulos ou numeração
