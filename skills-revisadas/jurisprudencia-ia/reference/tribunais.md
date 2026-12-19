# Siglas de tribunais aceitas pelo JurisprudênciaIA

Levantamento feito no código do próprio site em 07/10/2026. Use as siglas em
minúsculas, sem pontos ou hífens, no campo `tribunais` de `scripts/buscar.js`.
Se uma sigla devolver "HTTP 404", o site deixou de reconhecê-la: avise o usuário
e siga com as demais.

## Tribunais superiores

| Sigla | Tribunal | Observação |
|-------|----------|------------|
| `stf` | Supremo Tribunal Federal | Traz também súmulas, súmulas vinculantes e temas de repercussão geral |
| `stj` | Superior Tribunal de Justiça | Traz também súmulas, recursos repetitivos, IAC e PUIL |
| `tst` | Tribunal Superior do Trabalho | Traz também súmulas, OJs e IRR |
| `tse` | Tribunal Superior Eleitoral | |
| `stm` | Superior Tribunal Militar | |

## Justiça Eleitoral (TREs)

`treac` · `treal` · `tream` · `treap` · `treba` · `trece` · `tredf` · `trees` ·
`trego` · `trema` · `tremg` · `trems` · `tremt` · `trepa` · `trepb` · `trepe` ·
`trepi` · `trepr` · `trerj` · `trern` · `trero` · `trerr` · `trers` · `tresc` ·
`trese` · `tresp` · `treto`

(Padrão: `tre` + UF. O TRE da Paraíba é `trepb`.)

## Justiça Federal

`trf1` · `trf2` · `trf3` · `trf4` · `trf5` · `trf6`

## Justiça do Trabalho

`trt1` a `trt24` (ex.: `trt13` é o TRT da Paraíba).

## Justiça Estadual (TJs)

`tjac` · `tjal` · `tjam` · `tjap` · `tjba` · `tjce` · `tjdft` · `tjes` · `tjgo` ·
`tjma` · `tjmg` · `tjms` · `tjmt` · `tjpa` · `tjpb` · `tjpe` · `tjpi` · `tjpr` ·
`tjrj` · `tjrn` · `tjro` · `tjrr` · `tjrs` · `tjsc` · `tjse` · `tjsp` · `tjto`

## Justiça Militar estadual

`tjmmg` · `tjmrs` · `tjmsp`

## Sugestões por matéria

| Matéria | Tribunais recomendados |
|---------|------------------------|
| Eleitoral | `tse` + TRE da circunscrição (ex.: `trepb`); `stf` quando houver questão constitucional |
| Penal / processual penal | `stj`, `stf` + TJ ou TRF de origem |
| Civil / consumidor | `stj` + TJ de origem |
| Previdenciário | `stj`, TRF da região |
| Trabalho | `tst` + TRT da região |
| Tributário | `stj`, `stf` + TJ/TRF de origem |
| Administrativo / licitações | `stj`, `stf` + TJ/TRF de origem (o site não cobre tribunais de contas) |
