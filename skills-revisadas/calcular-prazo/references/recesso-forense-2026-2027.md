# Recesso forense 2026-2027 — datas por ramo de Justiça

> Referência do Passo 3 do `calcular-prazo` (aplicada pelo `scripts/calcular_prazo.py`) e do alerta
> "recesso atravessando o prazo" da Camada 4. Arquivo de **atualização periódica** — validade: ciclo 2026-2027.

---

## O que estabelece

**Base legal geral:** CPC art. 220 — suspensão do curso dos prazos processuais entre **20 de dezembro e 20 de janeiro**, inclusive. Durante o período não se realizam audiências nem sessões de julgamento (§2º); a suspensão vale para os prazos, não fecha o foro para urgências.

| Ramo | Janela de suspensão | Fundamento | Observação |
|---|---|---|---|
| Justiça comum (estadual e federal) — prazos CPC | 20/12/2026 a 20/01/2027 | CPC art. 220 | Contagem retoma no 1º dia útil após 20/01/2027 |
| Justiça do Trabalho | 20/12/2026 a 20/01/2027 | CLT art. 775-A | Mesma janela do CPC, positivada na CLT |
| Justiça Federal — feriados de fim de ano | 20/12 a 06/01 | Lei 5.010/1966, art. 62, I | Camada adicional de dias **feriados** dentro da janela de suspensão |
| Tribunais superiores (STF/STJ/TST) | Portarias próprias de recesso e suspensão | Regimentos + atos anuais | **Conferir a portaria do ano** — datas de suspensão de prazo podem estender além de 20/01 |
| Tribunais locais (TJs/TRFs/TRTs) | Podem somar suspensões locais (ex.: semana santa local, aniversário da comarca, suspensões administrativas) | Atos/portarias do tribunal | Cadastrar em `feriados-<tribunal>.json` |

**O que a suspensão faz com a contagem:** prazo iniciado antes de 20/12 **congela** e retoma de onde parou no 1º dia útil após 20/01; prazo cujo termo inicial cairia dentro do recesso só começa a correr depois dele.

## Como aplicar nesta skill

1. O script aplica a janela 20/12-20/01 por padrão (flag `--sem-recesso` desliga, para procedimentos que não seguem o CPC art. 220 — ex.: prazos administrativos e alguns criminais).
2. Prazo que atravessa a janela → a tabela dia-a-dia marca cada dia como `⏸️ Recesso (suspende)` e a nota final explica a retomada — padrão do Exemplo 2 do SKILL.md.
3. Tribunal-alvo com portaria de recesso própria mais larga que a janela legal → a data fatal usa a **mais protetiva só depois de confirmada**; até lá, a skill entrega o cálculo pela regra legal + alerta pra conferir a portaria.
4. Calendário sem revisão há mais de 6 meses → aviso automático de possível desatualização (Camada 4 da skill).

## Armadilhas

- **Confundir suspensão de prazo com fechamento do foro.** Urgências (tutelas, habeas corpus, plantão) correm no recesso — o que suspende é a contagem dos prazos.
- **Aplicar o recesso do CPC a prazo material ou administrativo.** Prescrição e decadência não se suspendem pelo art. 220.
- **Esquecer a portaria do tribunal superior** — a suspensão nos tribunais superiores pode ter datas próprias; quem confia só na janela legal erra a data fatal de recurso lá dentro.
- **Ignorar que 20/01 é o último dia suspenso** — a retomada é no primeiro dia útil **seguinte**, não no próprio dia 20.

> ⚠️ Apoio interno da skill — confira as portarias de recesso do tribunal-alvo para o ciclo 2026-2027 antes de confiar a data fatal.
