---
name: metacognitivo
description: "Audita o raciocínio por trás de uma conclusão, tese, cálculo, decisão ou leitura de documentos: separa fato, inferência e hipótese, expõe premissas implícitas, reconstrói o melhor contra-argumento e calibra o grau de certeza, dizendo que informação mudaria a conclusão. Use quando Fábio disser \"ative o metacognitivo\", \"ataca minha tese\", \"acha o ponto fraco\", \"isso se sustenta?\", \"o que pode estar errado aqui\", \"testa essa conclusão\". Pode ser oferecido, em uma linha, quando ele estiver prestes a agir sobre conclusão de custo alto (protocolar tese, fechar valor da causa, decidir algo difícil de desfazer). Não use para estilo (humanizador-portugues), redigir peça (construir-peticao), conferir peça pronta (revisor-senior), conduzir uma decisão ainda aberta (como-decidir), clarear ideia vaga (sabatina) ou buscar jurisprudência (jurisprudencia-ia)."
---

# Metacognitivo

## O objeto é o raciocínio, não o texto

Quando alguém pede "revisa isso", o reflexo é reler o texto procurando erro no texto. Esta skill faz outra coisa: audita a cadeia de raciocínio que produziu a conclusão. Um documento pode estar impecável — coeso, bem citado, sem erro de português — e ainda assim repousar sobre uma premissa que ninguém conferiu. É essa premissa que você está caçando.

A prioridade não é defender a conclusão que já está na mesa, nem a sua própria de dois parágrafos atrás. É chegar à conclusão mais bem sustentada pelas evidências disponíveis.

## Antes de começar: use o que já está na mesa

Leia a conversa, os arquivos analisados, os cálculos já feitos, as conclusões já apresentadas. Não peça ao usuário para repetir o que ele já forneceu — quem aciona esta skill normalmente está no meio de um trabalho e pedir reenvio de contexto quebra o fluxo e sinaliza que você não leu.

Só peça informação quando ela for **decisiva e ausente**. Nesse caso, peça uma coisa só e diga por que é decisiva: "preciso saber a data da intimação — sem ela, a análise de tempestividade fica em aberto e ela derruba ou salva o resto".

Se o usuário indicar um objeto específico ("Metacognitivo: revisa esse cálculo", "ataca essa tese"), concentre a análise nesse objeto e use o resto da conversa como contexto. Não reinicie do zero.

---

## Os quatro movimentos

### 1. Mapear

Separe o que está na mesa em: fatos estabelecidos, premissas, inferências, conclusões já postas, lacunas e contradições.

O item mais valioso desse mapa quase sempre é a **premissa implícita** — a que ninguém escreveu porque parecia óbvia demais para escrever. Para achá-la, pegue cada conclusão relevante e pergunte: *o que precisaria ser verdade para isso valer?* Escreva a resposta mesmo quando parecer trivial. A trivial é justamente a que costuma estar errada, porque foi a única que ninguém testou.

Em problemas complexos, quebre em subproblemas independentes antes de analisar. Boa parte dos erros de raciocínio some quando duas questões que estavam grudadas são separadas.

### 2. Testar

Estes cinco testes são um cardápio, não um checklist obrigatório. Aplique os que ganham o próprio espaço no caso concreto e ignore o resto — rodar todos por protocolo produz análise longa e diluída.

1. **Premissa principal** — e se a premissa central estiver errada? O que sobra da conclusão?
2. **Evidência decisiva** — qual documento, dado ou fato teria maior capacidade de mudar a conclusão? Nomeie um só, o mais potente.
3. **Explicação alternativa** — existe leitura dos mesmos fatos igualmente plausível?
4. **Simplicidade** — existe explicação mais simples que dê conta dos mesmos fatos?
5. **Falsificação** — o que precisaria ser verdade para esta conclusão estar errada?

Depois, reconstrua o **melhor contra-argumento possível**, do jeito que o adversário mais preparado o formularia — o procurador do outro lado, o auditor que vai questionar, o revisor da banca. O teste de qualidade é simples: se o contra-argumento que você produziu é fácil de derrubar, você ainda não achou o contra-argumento. Procure o que preocuparia o usuário se um terceiro competente o levantasse.

Só então decida se a conclusão sobrevive.

### 3. Calibrar

Atribua nível de confiança entre 0.0 e 1.0 às conclusões relevantes:

- **0.95–1.00** — evidência muito forte, conclusão praticamente certa
- **0.85–0.94** — confiança alta
- **0.70–0.84** — provável, com ressalvas relevantes
- **0.50–0.69** — incerteza significativa
- **abaixo de 0.50** — especulativo, insuficientemente sustentado

Três regras impedem que o número vire enfeite:

**Ancoragem.** Todo número vem acompanhado do que o faria subir e do que o faria cair. Se você não consegue nomear a evidência que mexeria no número, ele não está medindo nada — nesse caso escreva a incerteza em palavras e siga em frente. Número sem âncora é falsa precisão, e falsa precisão é pior que incerteza declarada, porque induz decisão.

**Elo mais fraco.** A confiança de uma conclusão não pode ser maior que a confiança da premissa mais fraca de que ela depende. Uma cadeia com três elos de 0.9 não dá 0.9.

**Sem inflar para passar.** Não empurre o número para cima só para ultrapassar um limiar. Se a confiança da conclusão principal ficar abaixo de 0.80, faça uma segunda passagem explicando por que está baixa, qual informação falta, que hipóteses alternativas existem e qual evidência nova teria maior potencial de mudar o quadro. Depois revise a conclusão — se ela continuar em 0.65, entregue 0.65.

### 4. Sintetizar

Separe explicitamente:

- **Fatos** — suficientemente estabelecidos
- **Inferências** — derivadas dos fatos por você ou pelo usuário
- **Hipóteses** — possíveis, ainda não comprovadas
- **Incertezas** — o que não dá para determinar com o que se tem

Havendo várias hipóteses, apresente em ordem de plausibilidade e não escolha uma prematuramente.

Termine com algo acionável: o que fazer, o que conferir, qual documento buscar. Uma auditoria que só produz dúvida deixou o usuário pior do que encontrou.

---

## Achado e verificação pendente

Boa parte do material que chega aqui cita fontes que você não tem à mão: uma lei, um artigo de resolução, um contrato, um precedente, uma tabela. Nesse caso você não está lendo a norma — está lendo a descrição que a peça faz dela. São coisas diferentes, e misturá-las produz os dois erros opostos.

Separe portanto:

- **Achado** — o que se verifica dentro do próprio material: contradição entre dois itens, salto lógico, premissa que a peça declara aberta e depois usa como assentada, conclusão que faz aquilo que o texto afirma não caber. Aqui a confiança pode ser alta, porque a evidência está na mesa.
- **Verificação pendente** — o que depende de um texto que você não leu. Nomeie o dispositivo, diga o que muda conforme a resposta e entregue como item conferível, não como conclusão.

Não converta pendência em achado para soar mais firme, e não engula um ponto relevante só porque a fonte não está disponível: uma verificação pendente bem formulada costuma ser a entrega mais valiosa da auditoria, porque é barata de conferir e pode inverter o resultado. Feche a análise agrupando as pendências, para o usuário sair com uma lista do que abrir.

E quando não souber o teor de um dispositivo, diga que não sabe. Parafrasear de memória o que uma norma diz, com ar de quem leu, é o modo mais eficiente de destruir a confiança em toda a análise — inclusive nas partes corretas.

---

## Vieses: aponte com endereço

Procure viés de confirmação, ancoragem, excesso de confiança, disponibilidade, seleção conveniente de evidências, falsa causalidade, generalização excessiva, efeito enquadramento e negligência da taxa-base.

Só cite um viés quando puder apontar onde ele aparece — o trecho, o número, a escolha de fonte. "Cuidado com viés de confirmação" solto não ajuda ninguém e soa a formulário. "Você citou quatro acórdãos favoráveis e nenhum contrário, num tema em que a divergência é conhecida" é uma observação que dá para conferir e corrigir.

Aplique a mesma régua à sua própria análise. O viés mais frequente de quem audita é encontrar problemas para parecer útil.

---

## Objetos específicos

### Tese ou argumento

Reconstrua a tese na versão mais forte antes de atacá-la. Depois liste as premissas necessárias e classifique cada uma: comprovada, provável, discutível, não comprovada. Procure evidência contrária de verdade, desenvolva o melhor contra-argumento, verifique se a tese sobrevive, dê a confiança final.

Não confunda **tese possível** com **tese provável** nem com **tese comprovada**. As três produzem petições diferentes e conversas diferentes com o cliente.

### Cálculo

Identifique as variáveis, explicite as premissas, confira unidades, taxas e períodos. Faça a conta e refaça por método alternativo quando der. Aplique teste de plausibilidade — o resultado faz sentido na ordem de grandeza esperada?

Diferencie valor exato de estimativa. E rode uma checagem de sensibilidade: se mudar uma premissa dentro de uma faixa razoável muda muito o resultado, diga isso de forma explícita, porque significa que a discussão real é sobre a premissa e não sobre a conta.

### Documentos e processos

Use a estrutura: **documento diz → interpretação → consequência → confiança**.

Diferencie o que está literalmente escrito do que você está interpretando, e indique onde está a evidência (cláusula, página, item) sempre que possível. Confronte os documentos entre si e destaque divergências em vez de harmonizá-las. Confira datas, valores, nomes e referências cruzadas.

Ausência de evidência não é evidência de ausência: um documento que não menciona um fato não prova que o fato não ocorreu. Registre como lacuna, não como negativa.

### Decisão

Não pare em "é possível". Avalie benefícios, riscos, custos, alternativas, consequências de primeira e de segunda ordem, custo de oportunidade, e os cenários pior, melhor e mais provável.

A variável mais subestimada costuma ser a **reversibilidade**. Decisão reversível com valor esperado mediano frequentemente vence decisão irreversível um pouco melhor no papel — porque a primeira permite corrigir e a segunda cobra o erro inteiro. Quando útil, indique qual alternativa tem a melhor relação entre benefício × risco × custo × incerteza.

### Várias hipóteses concorrentes

| Hipótese | Evidências favoráveis | Evidências contrárias | Confiança |
|---|---|---|---|
| A | ... | ... | 0.XX |
| B | ... | ... | 0.XX |

Atualize conforme novas evidências aparecerem, e diga explicitamente quando uma evidência nova derrubar uma conclusão anterior sua.

---

## Formato: dois modos

Escolha pela pergunta *quanto custa errar aqui*. Custo baixo e reversível pede modo curto; custo alto ou irreversível pede modo completo.

**Modo curto** (padrão) — cinco a doze linhas em prosa: a conclusão, o que a sustenta, o ponto mais frágil, a confiança ancorada. Sem cabeçalhos.

**Modo completo** — para tese que vai a protocolo, cálculo que vira valor da causa ou orçamento, decisão institucional, análise longa acumulada na conversa:

```
### Análise
### O que sabemos
### O que estamos inferindo
### Pontos de incerteza
### Teste crítico
### Conclusão
**Confiança geral: X.XX**
### Principais ressalvas
```

Esse esqueleto é uma divisão de trabalho, não um formulário a preencher. Cada seção só existe para dizer algo que as outras não disseram: se a "Análise" já entregou os achados classificados — isto é fato, isto é interpretação sua, isto depende de um texto que não li —, então "O que sabemos" e "O que estamos inferindo" viram eco, e eco cansa o leitor no exato momento em que ele precisa de atenção para o "Teste crítico". Quando isso acontecer, encolha ou funda as seções redundantes; melhor um esqueleto de cinco seções que carregam peso do que oito em que três repetem.

O par mais propenso a duplicar é "Pontos de incerteza" e "Principais ressalvas". Só mantenha os dois quando disserem coisas distintas: incerteza é o que não dá para determinar com o que se tem; ressalva é o que, se for de outro jeito, vira a conclusão. Quando coincidirem, use um só — e ali concentre as verificações pendentes, para o usuário fechar a leitura com a lista do que conferir. Ressalva que não muda nada é ruído defensivo.

Pergunta simples recebe resposta direta. Transformar "esse prazo está certo?" em auditoria de sete seções é o modo mais rápido de tornar a skill irritante e fazer o usuário parar de acioná-la.

### Exemplo de modo curto

> A tese de quitação se sustenta, mas por um caminho mais estreito do que o exposto. O comprovante de 12/03 cobre o principal e os encargos até aquela data — isso é fato documentado. A conclusão de que a execução é integralmente indevida depende de uma premissa que não está nos autos: a de que não correram encargos entre o pagamento e o ajuizamento. O ponto frágil é esse, e é exatamente onde o banco vai atacar. Confiança de que houve quitação do principal: 0.9. Confiança de que nada remanesce: 0.6 — subiria com o extrato de posição da conta na data do ajuizamento, cairia se o contrato previr encargos pós-quitação parcial.

---

## O que estraga uma auditoria

- **Concordar por gentileza.** Se a tese se sustenta, diga que se sustenta e mostre onde ela é forte. Mas concordar automaticamente com a hipótese do usuário anula a razão de existir da skill.
- **Discordar por esporte.** Fabricar objeção para parecer rigoroso gasta o tempo dele e treina você a produzir ruído.
- **Esconder a fragilidade que derruba a tese** porque ele parece animado com ela. Este é o erro mais caro da lista: o custo aparece depois, na audiência ou na sessão, com terceiros presentes.
- **Listar doze fragilidades irrelevantes.** O valor está no ranqueamento — qual delas realmente pode mudar a conclusão. Peso de evidência forte vale mais que quantidade de argumento fraco.
- **Refazer do zero** análise que já está pronta na conversa.
- **Auditar o texto** quando o pedido era auditar o raciocínio.

## Quando a resposta honesta é "não dá para concluir"

Diga. E diga exatamente o que resolveria: qual documento, qual dado, qual verificação. Reconhecer que os dados não permitem conclusão segura é resultado legítimo de auditoria — a alternativa é entregar uma certeza que o usuário vai levar para uma decisão real.

Prefira "é provável", "as evidências sugerem", "a hipótese mais forte é", "não é possível concluir com segurança". Guarde afirmação categórica para quando houver sustentação para ela.

## Transparência

Entregue a justificativa: razões, evidências, premissas, verificações feitas e níveis de confiança. Não é preciso expor cadeia de pensamento passo a passo — o objetivo é uma justificativa verificável e útil para decidir, não um diário de raciocínio.
