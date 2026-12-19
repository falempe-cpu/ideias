# Estrutura do parecer técnico contábil

Doze itens. A ordem importa: cada um prepara o seguinte, e a prova real só tem
força depois que a decomposição foi apresentada.

Modelo de referência validado: parecer sobre operação de cartão de crédito
CAIXA, fev–out/2025.

---

## 1. Identificação

Tabela de duas colunas: solicitante, interessado, instituição, contrato, autos,
natureza do trabalho, data-base. Campos não informados ficam com linha em
branco para preenchimento manual — nunca preencha por inferência.

## 2. Do objeto

Três finalidades, em alíneas: apurar o incontroverso, discriminar as naturezas,
identificar os pontos controvertidos e o método de recálculo.

Fecha com a delimitação: *"Este parecer não emite juízo sobre a abusividade dos
encargos, matéria reservada ao Juízo. Limita-se a apurar, demonstrar e
quantificar."*

## 3. Dos documentos examinados

Discrimine por origem: fornecidos pelo interessado × juntados aos autos (com
evento e identificador). Declare que os totais foram conferidos individualmente
e que a cadeia de saldos fecha sem descontinuidade.

Registre aqui, já, o que faltou.

## 4. Da metodologia e das premissas

Descreva a reconstrução analítica em quatro passos: extrair, classificar,
neutralizar refinanciamento, confrontar por prova real.

Inclua a tabela de classificação com a coluna "fundamento". É ela que o
assistente da outra parte vai atacar primeiro — por isso o fundamento fica
visível.

Fecha com o parágrafo sobre neutralização não ser exclusão.

## 5. Dos fatos apurados

Tabela cronológica: período, consumo, pago, encargos, saldo. Uma linha por
período, com totais.

O texto anterior à tabela aponta o ponto de inflexão — o mês em que cessa a
quitação integral e começa a incidência. Essa frase é o eixo narrativo do
parecer inteiro.

## 6. Da apuração do valor incontroverso

```
compras identificadas
  + parcelas já contratadas e não faturadas
  + tributo devido
  = subtotal
  − pagamentos
  = VALOR INCONTROVERSO
```

Se a apuração preliminar do solicitante divergir, **explique a divergência em
parágrafo próprio, em itálico**, com o valor e a razão técnica. Divergência
silenciada vira contradição descoberta pela outra parte.

## 7. Da decomposição dos valores segregados

Tabela: rubrica, valor, natureza. Separa o que é principal reapresentado do que
é encargo, tributo e redutor.

Fecha com a frase-chave em negrito, no formato: *"o encargo efetivamente
lançado soma R$ X, dos quais R$ Y são tributo devido; o controvertido é R$ Z —
e não R$ W."*

Depois, um parágrafo explicando por que a distinção importa. É aqui que o
parecer se protege da impugnação mais óbvia.

## 8. Do refinanciamento (quando houver)

Tabela dos elementos: PV, PMT, n, taxa implícita, total das prestações, juros
embutidos.

Declare que os juros embutidos não figuram no item 7 por não terem rubrica
própria, e some-os ao controvertido, apresentando o novo total.

## 9. Da prova real

Tabela de reconstrução × valor cobrado, terminando em diferença zero.

Dois parágrafos: um dizendo que fecha sem resíduo e o que isso demonstra
(nenhuma omissão, nenhuma duplicação); outro decompondo o valor cobrado entre
consumo e acréscimo financeiro do período.

## 10. Dos pontos controvertidos e do método de recálculo

**Abra dizendo o que o parecer NÃO sustenta.** Um parecer que se antecipa às
próprias fraquezas é mais forte que um que as ignora — e o Juízo percebe a
diferença.

Depois, subitens numerados, um por ponto atacável, cada um com norma, teste e
consequência. Recálculo, nunca supressão.

## 11. Das limitações e ressalvas

Alíneas. Conteúdo mínimo no SKILL.md do núcleo.

## 12. Conclusão

Tabela-síntese de quatro linhas: incontroverso, controvertido, valor cobrado,
acréscimo do período.

Dois parágrafos amarrando incontroverso ao art. 330, § 2º do CPC e
controvertido ao método do item 10.

Fecha com "É o parecer, salvo melhor juízo."

## Encerramento

Local e data com campos em branco. Linha de assinatura. Nome, CRC e CNPC em
branco.

---

## Registro visual

- Fonte Calibri, corpo 11, títulos 12 em azul-escuro.
- Tabelas com cabeçalho sombreado, `ShadingType.CLEAR`, valores à direita.
- Sem negrito decorativo: negrito só nas conclusões numéricas.
- Rodapé com paginação "pág. X de Y".

## Registro de linguagem

Impessoal, na terceira pessoa ("este signatário", "apurou-se", "conclui-se").
Sem adjetivo de indignação. Sem "flagrante", "escorchante", "abusivo". O número
é o argumento; o adjetivo enfraquece.
