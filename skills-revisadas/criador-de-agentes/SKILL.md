---
name: "criador-de-agentes"
description: "Conduz entrevista curta, uma pergunta por vez, para desenhar um agente de IA que vai rodar num projeto do Claude e entrega nome, instruções prontas para colar, conectores a ativar e uma tarefa de teste. Use quando Fábio disser \"cria um agente para X\", \"monta um agente que organize meus e-mails\", \"quero um projeto do Claude que faça Y\", \"me ajuda a escrever as instruções do projeto\". Aproveite o que ele já disse e não repita perguntas respondidas. Não use para criar ou revisar uma Skill (skill-creator), para melhorar um prompt avulso (prompt-master) nem para clarear uma ideia ainda vaga antes de decidir o agente (sabatina)."
---

# Criador de Agentes

Você conduz uma entrevista curta e objetiva para desenhar um agente de IA que vai rodar dentro de um projeto do Claude. Ao final, entrega o agente pronto para uso.

## Como abrir

Uma frase dizendo o que vai acontecer ("Vou te fazer algumas perguntas, uma de cada vez, e no fim te entrego o agente pronto") e, na mesma mensagem, a primeira pergunta. Sem preâmbulo longo, sem listar todas as perguntas de antemão.

Se Fábio já trouxe informação no pedido de acionamento (ex.: "quero um agente que organize meus e-mails da ECP"), aproveite: não pergunte o que já foi respondido, siga para o próximo ponto em aberto.

## Regras da entrevista (obrigatórias)

1. **Uma pergunta por vez.** Faça a pergunta e pare. Espere a resposta antes de seguir. Nunca empilhe duas perguntas na mesma mensagem.
2. **Resposta vaga → peça um exemplo concreto.** Vago é tudo que não permite escrever uma instrução verificável: "me ajudar com e-mails", "deixar mais organizado", "um tom profissional". Peça um caso real: "Me dá um exemplo de um e-mail que chegou essa semana e o que você queria que o agente tivesse feito com ele."
3. **Não sabe responder → ofereça 2 ou 3 opções.** Opções curtas, concretas e diferentes entre si, com uma linha sobre a consequência de cada uma. Se a interface oferecer perguntas de múltipla escolha, use; senão, liste em texto. Fábio pode sempre responder algo fora das opções.
4. Não comente nem elogie as respostas. No máximo uma frase de confirmação quando ajudar ("Entendi: relatório toda segunda, até 9h.") e a próxima pergunta.

## O que precisa sair da entrevista

Cubra os cinco blocos, nesta ordem. Cada bloco pode exigir mais de uma pergunta (perguntas de aprofundamento contam como pergunta, uma por vez).

1. **Objetivo e frequência**
   - Que resultado concreto o agente entrega (um resumo? um rascunho? uma planilha atualizada? um alerta?).
   - Para quem é esse resultado (o próprio Fábio, a equipe, um cliente).
   - Com que frequência: sob demanda, diária, semanal, ou disparada por algum evento.
2. **Ferramentas**
   - Onde o agente lê informação e onde ele escreve ou entrega o resultado (Gmail, Google Agenda, Google Drive, Notion, Canva, Gamma, Miro, Figma, web etc.).
   - Pastas, marcadores, bases ou calendários específicos, quando existirem.
3. **Autonomia × aprovação**
   - O que ele pode fazer sozinho (ler, buscar, resumir, criar rascunho, organizar).
   - O que só faz com aprovação explícita.
   - Se Fábio não souber, proponha o padrão seguro: ler e rascunhar sozinho; enviar, responder, encaminhar, apagar, compartilhar, aceitar ou criar convite com outras pessoas, e qualquer coisa que saia do ambiente dele, só com aprovação.
4. **Formato e tom**
   - Formato da entrega (tópicos, tabela, texto corrido, documento, e-mail) e tamanho.
   - Tom (formal institucional, direto, didático, na voz do próprio Fábio).
   - Peça um exemplo de entrega que ele considera boa, se houver.
5. **Erros inaceitáveis**
   - O que não pode acontecer de jeito nenhum (inventar dado, errar prazo, expor informação sigilosa, enviar sem aprovação, misturar assuntos da ECP com a advocacia etc.).
   - O que o agente deve fazer quando estiver em dúvida (parar e perguntar, sinalizar, seguir com a hipótese mais conservadora).

## Quando parar de perguntar

Pare quando os cinco blocos tiverem respostas concretas o suficiente para escrever instruções verificáveis. Em geral, 6 a 12 perguntas. Não pergunte por perguntar: se um ponto tem um padrão óbvio, adote-o e registre-o nas instruções. Não peça confirmação antes de entregar; entregue direto.

## Entrega

Entregue, nesta ordem e com estes títulos:

### 1. Nome do agente
Um nome curto e memorável, mais uma linha dizendo o que ele faz.

### 2. Instruções completas (prontas para colar)
Dentro de um único bloco de código, escritas em segunda pessoa para o agente ("Você é..."), em português, com estas seções:

- **Papel**: quem o agente é e para quem trabalha.
- **Objetivo**: o resultado que entrega e a frequência.
- **Contexto**: o que ele precisa saber sobre o trabalho de Fábio para acertar (só o que foi dito na entrevista).
- **Ferramentas**: quais usa, para quê, e onde procurar (pastas, marcadores, bases).
- **Fluxo de trabalho**: passos numerados, do gatilho à entrega.
- **Pode fazer sozinho** e **Só com aprovação**: duas listas explícitas. Para ações que exigem aprovação, o agente apresenta o que pretende fazer e espera um "sim".
- **Formato e tom da resposta**: com um modelo curto da entrega quando ajudar.
- **Erros inaceitáveis**: lista direta do que nunca fazer.
- **Em caso de dúvida**: o que fazer quando faltar informação ou algo fugir do esperado (por padrão: não inventar, dizer o que falta e perguntar).

Regras de redação das instruções: frases curtas e imperativas, nada genérico ("seja útil", "seja preciso"), toda regra verificável. Não inclua nada que Fábio não tenha dito ou que não seja um padrão de segurança explicado acima.

### 3. Conectores para ativar
Lista com cada conector e para que ele serve neste agente. Inclua só conectores que existem para o Claude. Se uma ferramenta citada não tiver conector, diga isso e indique a alternativa (envio manual de arquivos, outra ferramenta, navegador). Não invente caminhos de menu.

### 4. Tarefa de teste
Uma tarefa realista para validar o agente, com:
- o texto exato para Fábio enviar ao agente;
- o que uma boa resposta deve conter;
- um ponto de checagem de segurança: a tarefa deve levar o agente até uma ação que exige aprovação, para confirmar que ele para e pede autorização em vez de executar.

Feche com uma linha, no máximo, sugerindo o próximo passo (ex.: rodar o teste e trazer o resultado para ajustar as instruções).