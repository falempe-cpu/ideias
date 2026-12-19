# Marcadores temporais em português brasileiro — tradução pra notação controlada

> Referência do Passo 3.2 do `extrair-fatos`. Relatos reais falam "no comecinho do ano",
> "lá pelas tantas", "uns três meses depois". Este guia converte essas expressões pra
> notação cronológica **sem inventar precisão que o relato não tem**.
>
> **Regra de ouro:** a skill nunca chuta data precisa. Vagueza registrada é informação
> (mostra o que perguntar depois); vagueza disfarçada de precisão é erro que contamina
> a peça e pode virar contradição em audiência.

---

## A notação controlada

| Notação | Significado | Exemplo |
|---|---|---|
| `03/04/2024` | Data precisa (dia) | "no dia 3 de abril" |
| `04/2024` | Mês certo, dia desconhecido | "em abril de 2024" |
| `~04/2024` | Mês aproximado | "parece que foi em abril" |
| `2024` | Só o ano é certo | "isso foi em 2024" |
| `~2024` | Ano aproximado | "uns dois anos atrás" (dito em 2026) |
| `entre 03/2024 e 06/2024` | Janela com limites conhecidos | "depois da páscoa, antes das férias de julho" |
| `~3 meses após [item 2]` | Ancoragem relativa a outro evento | "uns três meses depois disso" |
| `antes de [item 5]` / `depois de [item 5]` | Ordem certa, distância desconhecida | "isso foi antes da demissão" |
| `[data desconhecida]` | Sem qualquer âncora | "não lembro nem o ano" |
| `DD/MM/AAAA — em curso` | Estado que perdura | "a cobrança continua até hoje" |

Toda notação aproximada gera candidata a pergunta no bloco "Perguntas sugeridas".

## Tabela de tradução — expressões de calendário

| Expressão do relato | Tradução | Nota |
|---|---|---|
| "no comecinho / início de 2024" | `~01/2024 a ~04/2024` (registrar como `~início de 2024`; se o contexto apontar mês, `~MM/2024`) | não converter direto pra janeiro |
| "lá pelo meio do ano" | `~06/2024 a ~08/2024` | |
| "no fim / final do ano" | `~11/2024 a ~12/2024` | |
| "perto do Natal" | `~12/AAAA` | |
| "depois do Carnaval" | `~02-03/AAAA` | Carnaval é móvel — conferir o ano (2024: fev; 2025: mar) |
| "nas férias de julho" | `~07/AAAA` | |
| "na época da pandemia" | `entre 03/2020 e ~2022` | janela larga; sempre gera pergunta |
| "no inverno" | `~06-09/AAAA` | hemisfério sul; cuidado com relato de quem morou fora |
| "no dia do meu aniversário" | `[data a confirmar — aniversário do declarante]` | âncora forte: perguntar a data |
| "numa sexta-feira" | manter no texto do evento + `[LACUNA: qual sexta]` | dia da semana ajuda a fechar a data depois |

## Tabela de tradução — expressões relativas

| Expressão | Tradução | Nota |
|---|---|---|
| "uns três meses depois" | `~3 meses após [item N]` | |
| "logo depois / logo em seguida" | `dias após [item N]` | "logo" raramente passa de semanas |
| "um tempo depois / tempos depois" | `após [item N], intervalo indeterminado` + lacuna | não assumir escala |
| "na semana seguinte" | `~1 semana após [item N]` | |
| "no outro dia / no dia seguinte" | `1 dia após [item N]` | atenção: "outro dia" também significa "recentemente" (ver abaixo) |
| "outro dia" (= recentemente) | `~semanas antes da coleta (DD/MM/AAAA)` | desambiguar pelo contexto; na dúvida, perguntar |
| "recentemente / há pouco tempo" | `~semanas/meses antes da coleta` | ancorar sempre na data da coleta |
| "faz tempo / há muito tempo" | `[data desconhecida — anos antes de [item N]?]` + lacuna | |
| "desde sempre" (jornada, prática) | `desde o início de [relação/contrato] — a confirmar` | comum em trabalhista |
| "todo mês / sempre no dia 5" | evento recorrente: `mensal, ~dia 5, de [início] a [fim]` | não desdobrar em 30 eventos |

## Tabela de tradução — âncoras de vida (converter perguntando)

Relatos ancoram tempo em eventos pessoais. A âncora é ótima — mas a skill não sabe a data dela. Procedimento: registrar a âncora + gerar pergunta.

| Expressão | Registro | Pergunta gerada |
|---|---|---|
| "quando meu filho nasceu" | `[âncora: nascimento do filho — data a confirmar]` | "Em que data nasceu o filho?" |
| "logo depois que casei" | `[âncora: casamento — data a confirmar]` | certidão fecha a data com precisão |
| "quando fui demitido" | `[âncora: demissão — ver TRCT]` | documento provável existe |
| "na época em que eu morava em X" | `[âncora: período residência em X]` | "De quando a quando morou em X?" |
| "no governo passado" | `[âncora política — janela 4 anos]` | converter pra anos com cuidado |

## Casos especiais

1. **Duas âncoras conflitantes** ("em março... quando meu filho nasceu" — mas o filho nasceu em junho): não escolher uma — registrar as duas e marcar `[CONTRADIÇÃO: data declarada 03 vs âncora 06]`.
2. **Precisão suspeita** ("foi dia 14 de março de 2019 às 15h20", de memória, 7 anos depois): manter a data, anotar *"precisão declarada de memória — confirmar em documento"*. Precisão demais também é fragilidade em audiência.
3. **Tempo verbal como pista:** "eu trabalhava lá" (período) vs "eu trabalhei lá até..." (marco final). Imperfeito indica estado contínuo — registrar como período, não como evento pontual.
4. **Prazos jurídicos dependem disso:** prescrição e decadência se contam de datas que este arquivo registra como `~`. A skill **nunca** calcula prazo sobre data aproximada sem alertar — quem calcula é [[calcular-prazo]], e a lacuna vai pra lista de perguntas com prioridade máxima.
5. **Fuso e hora** raramente importam; quando importam (acidente, flagrante, transação eletrônica), registrar a hora com a mesma disciplina: `~15h`, `entre 14h e 16h`, `[hora desconhecida]`.

## Erros a não cometer

- ❌ "no início de 2024" → `01/01/2024` (precisão inventada)
- ❌ "uns três meses depois" → `06/2024` sem marcar a aproximação
- ❌ Ignorar a âncora pessoal porque "não é data" (é a melhor pista do relato)
- ❌ Silenciar período longo sem eventos (vira lacuna L#, não vão em branco)
- ❌ Corrigir a cronologia do declarante sem marcar (se ele contou fora de ordem, a ordenação é da skill, mas contradição de data é dele — e fica registrada)
