# INDEX.md — modelo do índice mestre da base do escritório

> Referência do Passo 4 do `base-conhecimento`. Exemplo de como fica o
> `~/.claude/plugins/config/dr-claudio/base/INDEX.md` depois de algumas sessões de cadastro.
> A skill gera e mantém esse arquivo — o modelo abaixo é o formato a seguir.

---

## Como aplicar nesta skill

- O INDEX é **gerado**, nunca editado à mão como fonte de verdade — a verdade são os arquivos da base; o INDEX é o mapa.
- Toda operação de cadastro/substituição termina atualizando o INDEX + contadores (critério de aceite da skill).
- Outras skills ([[construir-peticao]], [[redigir-parecer]], [[pesquisa-juridica]]) leem o INDEX primeiro pra navegar rápido, sem varrer diretórios.
- Entradas apontam caminho relativo à raiz da base e trazem tags mínimas pra busca.

## Modelo

```markdown
# INDEX — Base de conhecimento do escritório
> Atualizado em: 12/05/2026 (gerado por base-conhecimento — não editar à mão)

## Contadores
| Categoria | Total |
|---|---|
| Petições-modelo | 14 |
| Teses | 6 |
| Jurisprudência verificada | 9 |
| Termos de glossário | 22 |
| Tabelas | 3 |

## Petições-modelo
### trabalhista (8)
- `peticoes-modelo/trabalhista/contestacao/horas-extras-cartao-integro.md` — contestação; tese: Súmula 338 TST; tags: horas-extras, jornada
- `peticoes-modelo/trabalhista/inicial/verbas-rescisorias-basica.md` — inicial; tags: rescisão, verbas
### previdenciario (6)
- `peticoes-modelo/previdenciario/inicial/aposentadoria-rural-segurado-especial.md` — inicial; tags: rural, Súmula 149 STJ

## Teses
- `teses/trabalhista/cartao-ponto-integro-neutraliza-he.md` — vínculos: jurisprudência 2 itens, peça-modelo 1 item
- `teses/previdenciario/inicio-prova-material-flexibilizado-boia-fria.md`

## Jurisprudência verificada
- `jurisprudencia/previdenciario/sumula-149-stj.md` — força 3; vitalidade ✅; conferida em 04/2026
- `jurisprudencia/trabalhista/tema-1046-stf.md` — força 4; conferida em 03/2026

## Glossário
- `glossario.md` — 22 termos (última adição: "verba honorária" → preferir "honorários advocatícios")

## Tabelas
- `tabelas/feriados-tjsp-2026.json`
- `tabelas/honorarios-seccional-referencia.json`
```

> Datas, arquivos e números acima são **fictícios de demonstração** — o INDEX real é sempre regenerado a partir do conteúdo efetivo da base.

## Armadilhas

- **Editar o INDEX sem tocar na base** — o mapa mente e as skills consumidoras navegam pro nada. Correção sempre no arquivo-fonte + regeneração.
- **Entrada sem tags** — vira invisível pra busca; o critério de aceite exige frontmatter completo antes da indexação.
- **Contadores desatualizados** — o advogado usa os contadores como visão de status (`/dr-claudio:status`); número furado corrói a confiança na base inteira.
- **Caminho absoluto no INDEX** — quebra quando a base muda de máquina; usar sempre caminho relativo à raiz da base.
