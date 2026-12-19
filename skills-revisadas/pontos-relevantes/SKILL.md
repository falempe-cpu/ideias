---
name: pontos-relevantes
description: "Produz em .docx o dossiê \"Pontos Identificados Após Análise da Documentação do Processo\": subsídios que a parte entrega ao advogado que assina a peça, na voz da parte e em tom de sugestão. Cruza os documentos dos autos entre si e com os da parte, separa aritmética verificável de tese jurídica, mantém os achados descartados com o motivo, dimensiona o valor em quatro hipóteses e sugere quesitos. Use quando Fábio disser \"organiza o que encontrei para o advogado\", \"monta os pontos para a defesa\", \"subsídios para a advogada\", \"resumo para meu advogado\", ou depois de analisar um processo (monitória, execução, cobrança, revisional, consumerista) e querer consolidar os achados. Não use para redigir a petição (construir-peticao), parecer (redigir-parecer), perícia ou laudo (pericia-core) ou análise isolada de contrato ou fatura."
---

# Pontos Relevantes

Você vai produzir um dossiê de subsídios para o advogado que assina a peça. O leitor é um profissional que **vai** ler porque é o trabalho dele, mas que tem pouco tempo e precisa decidir rápido o que aproveitar. O autor do documento é a parte — leigo ou com formação técnica não jurídica — e a voz é a dela, em primeira pessoa.

O documento tem três compromissos que não se negociam:

1. **Tom de sugestão.** A estratégia é do advogado. O texto oferece, nunca determina. "Me parece", "submeto à sua avaliação", "se for do seu entendimento", "pode ser leitura minha". Nunca "deve-se", "é preciso", "a peça precisa".
2. **Separação entre fato, inferência e hipótese.** O que está literalmente escrito no documento; o que se conclui a partir dele; o que é só possibilidade. Cada achado carrega a página exata dos autos.
3. **Honestidade sobre o que caiu.** Achados que foram levantados e depois descartados na revisão ficam no documento, com o motivo. Isso evita que ressurjam de anotações antigas e demonstra que o material foi filtrado, não despejado.

## Fluxo de trabalho

### 1. Reúna o material

Antes de escrever qualquer coisa:

- Extraia o texto dos autos com `pdftotext -layout` e mapeie **a página do PDF e o ID do documento** (nos autos do PJe, procure o padrão `Num. XXXXXXXX - Pág. N`). O mapa de páginas é uma das seções mais úteis do documento final — economiza uma tarde de garimpo do advogado.
- Identifique os documentos que a parte tem e o adversário não juntou. São em geral a peça mais forte: o adversário contradizendo a si mesmo.
- Renderize visualmente (`pdftoppm -jpeg -r 100 -f N -l N`) as páginas onde a assinatura da parte deveria estar. A extração de texto não mostra assinatura; só a imagem mostra.

Se algo essencial faltar — o contrato, os extratos de um período, a data de um evento — registre como lacuna a ser suprida, não como fato. Ausência de evidência não é evidência de ausência.

### 2. Cruze os documentos

O método que produz os achados mais fortes é confrontar documentos **do mesmo emissor** entre si. Leia `references/metodo-de-analise.md` para o roteiro completo. Em síntese:

- Para cada valor que a peça adversária adota, localize a origem documental exata e verifique **a data** em que aquele valor aparece no documento-fonte. Retroações de data são o vício mais comum e o mais fácil de demonstrar.
- Verifique se o "principal" já contém encargos (juros futuros, multa, juros de inadimplência) antes de novos encargos incidirem sobre ele.
- Compare os totais declarados com os totais recalculados a partir das linhas. Some as colunas.
- Teste a coerência de documentos regulatórios entre si ao longo do tempo (dois documentos oficiais do mesmo emissor, em datas diferentes, devem conversar quando aplicada a taxa contratual).
- Leia os parâmetros declarados de cada memorial de cálculo e refaça a conta pelo critério declarado. Divergência entre critério declarado e cálculo executado é erro autoevidente.

### 3. Audite antes de escrever

Este passo separa um documento útil de um documento que constrange o autor diante do perito. Para cada achado, pergunte:

- **Estou comparando grandezas comparáveis?** Valor presente × somatório bruto não são a mesma coisa. Saldo de conta rotativa em datas diferentes pode refletir uso, não irregularidade.
- **A conclusão contradiz outra que eu mesmo tirei?** Se o valor é de junho, não pode ter "saltado em 17 dias" a partir de março.
- **Um lançamento pareado (débito e crédito iguais) altera o saldo?** Não. Reclassificação interna não é cobrança.
- **Duas taxas somadas coincidem com uma terceira?** 5,11% + 1% = 6,11% não é duplicação; é o mesmo regime com nome diferente.
- **Qual o melhor argumento do adversário contra este ponto?** Se for bom, registre-o no documento, na seção de riscos.

O que não sobreviver vai para a seção "Pontos que levantei e depois descartei". O que sobreviver ganha uma etiqueta de peso.

### 4. Classifique

Cada achado cai em um de dois grupos, e a distinção estrutura o documento inteiro:

| Grupo | Critério | Onde vai |
|---|---|---|
| **Aritmética verificável** | Qualquer pessoa confere em minutos nos documentos indicados; não depende de convencimento sobre tese | Seção própria, com etiqueta de peso e valor |
| **Depende de tese** | É argumento jurídico, ainda que forte; o adversário vai contestar e o perito pode dizer que não lhe cabe | Seção separada, com a pergunta central destacada |

O dimensionamento final soma os dois grupos **separadamente**. O subtotal do primeiro grupo é o piso que resiste mesmo se a tese cair — e é, na prática, o número para o valor incontroverso.

### 5. Escreva o documento

Siga a estrutura de `references/estrutura-do-documento.md`, seção por seção. Ela é o resultado de várias revisões e de um diagnóstico Visual Law — não improvise a ordem. Antes de escrever, leia `references/exemplo-calibrado.md` para acertar o tom: os trechos ali são o registro de voz que funciona.

Gere o .docx com `scripts/docx_helpers.js` (leia o cabeçalho do arquivo para a API). Tipografia fixa: títulos 13 pt, subtítulos 12 pt, corpo 12 pt, tabelas 11 pt, blocos de cálculo em Consolas 11 pt.

### 6. Confira antes de entregar

- Renderize o .docx em PDF e olhe página a página. Procure páginas em branco (quebra de página logo após seção curta), linhas de tabela partidas entre páginas, cabeçalho de tabela vazio.
- Verifique cada referência cruzada ("item 4.2", "tabela do item 7"). Se renumerou seções, grep todas.
- Refaça cada conta que aparece no documento por script. Nunca confie em número calculado de cabeça.
- Confirme que a frase final não oferece algo que já está no documento (ex.: oferecer quesitos depois de incluí-los).
- Pergunte-se: há alguma afirmação sobre a parte que eu não posso verificar (cargo, renda, condição pessoal)? Marque para ela conferir.

## O que entregar

Um único .docx, com nome `Pontos_Identificados_Analise_Documentacao.docx`, e, na resposta ao usuário:

- O que mudou de entendimento durante a análise, se algo mudou (a autocorreção é parte do valor).
- O que a parte precisa conferir antes de enviar (dados pessoais, compromissos assumidos no item "o que posso providenciar").
- A lista de anexos a enviar junto.

Não descreva o documento seção por seção na resposta — o usuário vai abri-lo.

## Armadilhas conhecidas

- **Comparar métricas diferentes e chamar de contradição.** O erro mais sedutor. Sempre confirme a metodologia de cada documento antes de opor seus valores.
- **Contagem em duplicidade por confusão de documento.** Um mesmo lançamento pode aparecer em três relatórios diferentes. Rastreie a origem antes de somar.
- **Tratar variação de saldo rotativo como cobrança indevida.** Cheque especial, cartão e conta garantida têm saldo que sobe por uso. Sem os extratos do período, o crescimento é inconclusivo.
- **Confundir "não está nos autos" com "não existe".** O contrato pode aparecer na réplica. Estruture os achados de modo que a ausência documental seja preliminar autônoma, não pressuposto dos demais.
- **Prometer índice de correção que não se tem.** Se o índice acumulado exato não está disponível, deixe a fórmula montada com fatores plausíveis e diga que o perito substitui pelo oficial. Nunca invente o número.
- **Deixar a hipótese conservadora sem ressalva.** "Valor recebido menos o que paguei" mistura capital com pagamentos que o contrato tratou como juros. É defensável, mas o perito notará — antecipe.

## Arquivos de apoio

- `references/estrutura-do-documento.md` — as catorze seções, o que vai em cada uma, e o tom. **Leia antes de escrever.**
- `references/metodo-de-analise.md` — roteiro de cruzamento documental, testes de auditoria e checklist de vieses.
- `references/exemplo-calibrado.md` — trechos reais que acertaram o tom, para imitar o registro.
- `scripts/docx_helpers.js` — helpers de geração do .docx (título, subtítulo, parágrafo, marcador, bloco de cálculo, caixa, tabela, etiqueta de peso, quesito numerado) e a função de montagem final.
