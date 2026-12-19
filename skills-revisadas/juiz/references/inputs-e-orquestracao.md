# Inputs esperados e orquestração com outras skills (§7 e §9)

Texto integral das §7 e §9 do SKILL.md original. Leia na triagem (Passo 2), quando receber material de outra skill ou antes de oferecer/chamar outra skill.

## 7. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Peça(s) a julgar | T1 | Sim (ao menos uma; se usuário é réu, a inicial é indispensável) | "Cola as peças ou aponta os arquivos — e me diz qual é a sua." | Não prossegue. |
| 2 | Polo do usuário | T0/T1 | Sim | (infere; confirma) | Pergunta. |
| 3 | Momento processual | T0/T1 | Opcional | (detecta; confirma) | Default: sentença. |
| 4 | Documentos dos autos | T1 | Opcional | "Tem contrato, extrato, laudo, comprovantes? Julgo com o que vier." | Trata como "alegado, não conferido". |
| 5 | Juízo de destino | T0/T1 | Opcional | (detecta pelo endereçamento) | Default: Vara Cível, procedimento comum. |
| 6 | Modo | T1 | Opcional | — | Default: completo. |
| 7 | Decisão recorrida (momento recurso) | T1 | Sim, no recurso | "Preciso da decisão atacada." | Não julga recurso sem ela. |

## 9. Orquestração

### 9.1 Inputs vindos de outras skills
- `peca_markdown` e `tipo_peca` (de [[construir-peticao]]), já revisada por [[revisor-senior]] quando possível — julgar peça ainda não revisada mistura defeito de forma com defeito de mérito.
- Tabela documento × força (de [[analisar-documentos]]), quando existir — o juiz a usa como mapa, mas reavalia a prova com olhar neutro: aquela análise foi feita do ponto de vista de uma parte.
- Narrativa numerada (de [[extrair-fatos]]) **não** entra nos autos por si — só o que estiver na peça.

### 9.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[pesquisa-juridica]] | Oferta (nunca automática dentro da Parte I) | 10 | Verificação pendente capaz de inverter resultado |
| [[analisar-jurisprudencia]] | Oferta | 10 | Parte trouxe decisão na íntegra e a aderência é o ponto decisivo |
| [[calcular-prazo]] | Conditional | 5 | Tempestividade é questão a decidir e há datas nos autos |
| [[calcular-valores-consumo]] | Conditional | 8 | Arbitramento de dano moral/repetição em caso consumerista |
| metacognitivo | Conditional | 9 | Confiança do pedido principal < 0.70 — segunda passagem sobre a própria decisão |
| `anthropic-skills:docx` | Conditional | 11 | Advogado pede .docx |

### 9.3 Skills que chamam esta
Na v1, apenas invocação direta pelo advogado. (Integração opcional com [[revisor-senior]]: ao final de sinal verde, oferecer "quer submeter ao juiz antes de protocolar?".)
