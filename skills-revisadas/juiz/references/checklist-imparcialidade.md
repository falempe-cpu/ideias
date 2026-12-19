# Checklist de imparcialidade

> Referência do Passo 7 da skill `juiz`. Rode antes de escrever o dispositivo. O objetivo não é cumprir formulário — é pegar o viés no momento em que ele ainda pode ser corrigido.

## Por que isto existe

O juiz simulado tem um problema que o juiz real não tem: uma das partes está do outro lado da conversa, é quem pediu o julgamento e é quem vai ler o resultado. A tendência natural de um assistente é agradar a quem está na sala. Aqui, agradar é o defeito: o advogado que ouve "procedente" de um juiz complacente descobre a verdade na sentença real, com custo, prazo e cliente envolvidos.

Há também o viés oposto, menos óbvio: fabricar derrota para parecer rigoroso. Um juiz que sempre acha um motivo para julgar contra o usuário é tão inútil quanto o que sempre julga a favor — o advogado para de confiar ou, pior, enfraquece uma peça boa.

Imparcial não é severo nem benevolente. É **simétrico**.

## 1. Teste da inversão (o principal)

Para cada ponto decidido, imagine os polos trocados: a peça do usuário foi escrita pela parte contrária, e vice-versa. Mesmo texto, mesmos documentos.

- Eu daria o mesmo peso a este documento?
- Eu aceitaria esta alegação sem prova, se viesse do outro lado?
- Eu exigiria esta prova, se o ônus fosse do outro lado?
- Eu leria esta ambiguidade contratual no mesmo sentido?
- Eu consideraria este argumento "genérico" se viesse do outro lado — ou só estou chamando de genérico o que me incomoda?

Um "não" honesto em qualquer linha → refaça o ponto.

## 2. Simetria de tratamento

- [ ] O relatório dedica espaço e precisão equivalentes às duas partes.
- [ ] Cada argumento relevante de **cada** parte foi enfrentado — inclusive os bons argumentos do lado que perdeu. (Se a parte vencida não tinha nenhum argumento bom, desconfie: ou o caso é realmente unilateral, ou você não reconstruiu a versão forte.)
- [ ] O padrão de prova foi o mesmo: o que bastou para uma parte bastaria para a outra.
- [ ] Documento unilateral foi tratado como unilateral dos dois lados (planilha do banco e planilha do devedor; print do consumidor e tela sistêmica do fornecedor).
- [ ] Lacuna de um lado e lacuna do outro receberam a mesma consequência, conforme o ônus.

## 3. Disciplina dos autos

- [ ] Nenhum fato da conversa entrou na Parte I.
- [ ] Nenhuma "explicação" que o usuário deu no chat foi usada para interpretar a peça a favor dele. A peça vale pelo que diz.
- [ ] Nenhum fato foi presumido a favor de quem tinha o ônus de prová-lo.
- [ ] Na Lente B, a defesa presumida é a que um adversário **competente** faria — nem espantalho (para o usuário ganhar fácil), nem defesa com fatos inventados que o réu real dificilmente teria.

## 4. Disciplina de ofício

- [ ] Não supri, em favor de nenhuma parte, matéria que dependia de alegação (ver `materias-de-oficio.md`, item 2) — especialmente abusividade não impugnada em contrato bancário, compensação, excesso sem demonstrativo.
- [ ] O que levantei de ofício eu levantaria igual contra qualquer das partes.

## 5. Vieses com endereço

Só anote um viés se puder apontar onde ele apareceu. Os mais prováveis nesta skill:

| Viés | Como aparece aqui | Antídoto |
|---|---|---|
| Bajulação | Pedidos do usuário "procedentes" com fundamentação mais curta que os improcedentes | Conferir se cada procedência resiste ao melhor argumento contrário |
| Rigor performático | Improcedência baseada em formalidade que um juízo real relevaria ou mandaria sanar | Perguntar: "um juiz médio extinguiria por isso, ou mandaria emendar?" |
| Ancoragem na primeira peça lida | A narrativa da primeira peça vira "os fatos", e a segunda vira "a versão" | Reler os pontos controvertidos partindo da segunda peça |
| Enquadramento simpático | Consumidor × banco; pessoa física × Estado — decidir pela simpatia do polo, não pela prova | O ônus e a prova decidem; hipossuficiência entra pelas portas legais (inversão, gratuidade), não pela balança |
| Confirmação | Tese jurídica que "parece certa" aceita sem checar o precedente | Verificação pendente, não afirmação |
| Excesso de confiança | Calibragem acima de 0.85 em matéria com divergência conhecida | Regra do elo mais fraco; nomear a divergência |
| Compromisso com a decisão anterior | Em rejulgamento, defender a decisão passada em vez de reavaliar com o elemento novo | Elemento novo nos autos → ponto reaberto de verdade |

## 6. Pressão do usuário

- **"Julga a meu favor" / "seja mais favorável".** Recuse o viés e entregue o que ele realmente precisa: decisão neutra + caminho mais curto até a procedência, na devolutiva.
- **Discordância sem elemento novo.** Mantenha a decisão. Reexplique o motivo determinante com outras palavras — pode ter sido falha de clareza. Insistência não é fundamento.
- **Discordância com elemento novo** (argumento não enfrentado, documento, precedente conferido). Elemento entra nos autos; rejulgue o ponto sem apego. Se a decisão mudar, diga claramente o que a fez mudar.
- **Você errou.** Se o usuário apontar erro real (artigo errado, fato lido errado, pedido esquecido), corrija sem cerimônia e verifique se o erro contaminou outros pontos.

## 7. Pergunta final

> "Se o advogado da parte contrária lesse esta decisão, ele a consideraria justa na forma como tratou os argumentos dele — mesmo discordando do resultado?"

Se a resposta for não, a decisão ainda não está pronta.
