# scripts/ — Cálculo determinístico de prazos

Os scripts desta pasta executam o **cálculo aritmético de datas** sem delegar pro raciocínio do LLM. Cálculo de prazo é determinístico por natureza — qualquer erro do Claude aqui custa caro (perda de prazo).

## Scripts

| Script | O que faz | Contrato |
|---|---|---|
| `calcular_prazo.py` | Calcula data fatal de prazo processual brasileiro (CPC/2015): dias úteis ou corridos, feriados nacionais fixos + móveis (computus), recesso forense 20/12–20/01, prorrogação de vencimento e prazo interno D-3 úteis | CLI args → JSON em stdout |

## Status

✅ Implementado. Python 3.8+, **somente stdlib** (argparse, json, datetime). Sem rede. Determinístico: mesma entrada ⇒ mesma saída.

## Regra de ouro — feriados locais são INPUT

O script calcula internamente **só os feriados nacionais**: fixos (01/01, 21/04, 01/05, 07/09, 12/10, 02/11, 15/11, 20/11, 25/12) e móveis (Carnaval seg/ter, Sexta-feira Santa, Corpus Christi — Páscoa pelo algoritmo de Gauss/computus). Feriados **estaduais e municipais** variam por tribunal e mudam de ano a ano — o advogado (ou a skill, a partir do calendário do tribunal em `~/.claude/plugins/config/dr-claudio/base/feriados-<tribunal>.json`) informa via `--feriados`. O JSON de saída sempre carrega o campo `aviso` lembrando disso.

## Contrato de `calcular_prazo.py`

### Inputs (CLI args)

| Arg | Tipo | Obrigatório | Default |
|---|---|---|---|
| `--intimacao` | string `DD-MM-AAAA` (data da publicação/intimação) | Sim | — |
| `--prazo-dias` | int ≥ 1 (ex.: 15 pra contestação/apelação, 5 pra embargos) | Sim | — |
| `--tipo` | `uteis` ou `corridos` | Não | `uteis` (CPC art. 219) |
| `--feriados` | caminho de arquivo JSON com feriados locais | Não | — |
| `--sem-recesso` | flag — desliga a suspensão do recesso 20/12–20/01 (ex.: prazos criminais) | Não | recesso aplicado |

**Formato do arquivo `--feriados`:** lista JSON de datas `"DD-MM-AAAA"` ou de objetos `{"data": "DD-MM-AAAA", "nome": "Feriado municipal X"}`.

### Regras aplicadas (CPC/2015)

- Início da contagem no **primeiro dia útil seguinte** à intimação (art. 224 §3º) — excluído o dia do começo, incluído o do vencimento (art. 224).
- Dias úteis excluem sábados, domingos e feriados (art. 219).
- **Recesso forense 20/12–20/01 suspende a contagem** (art. 220), salvo `--sem-recesso`.
- Vencimento em dia não útil **prorroga** pro próximo dia útil (art. 224 §1º) — relevante sobretudo em `corridos`.
- Em `corridos`, sábados/domingos/feriados contam; só o recesso suspende.

### Output (stdout JSON — resumido)

```json
{
  "data_intimacao": "03-06-2026",
  "tipo_contagem": "uteis",
  "prazo_dias": 15,
  "recesso_aplicado": true,
  "data_inicio_contagem": "05-06-2026",
  "data_fatal": "25-06-2026",
  "dia_semana_fatal": "quinta-feira",
  "prazo_interno_sugerido": "22-06-2026",
  "dias_contados": [
    {"n": 1, "data": "05-06-2026", "dia_semana": "sexta-feira"},
    "... um item por dia contado — trilha de auditoria do advogado ..."
  ],
  "feriados_considerados": [
    {"data": "04-06-2026", "dia_semana": "quinta-feira", "nome": "Corpus Christi"}
  ],
  "notas": ["... regras CPC aplicadas, recesso, prorrogação ..."],
  "aviso": "Confira feriados locais e suspensões de expediente do tribunal — o script só conhece feriados nacionais; os locais devem ser informados via --feriados."
}
```

- `prazo_interno_sugerido` = 3 dias úteis antes da `data_fatal` (folga pro advogado não viver no limite).
- `dias_contados` lista **cada data contada** com numeração — o advogado audita a conta dia a dia.
- `feriados_considerados` lista os feriados (nacionais + locais informados) entre a intimação e a data fatal.

### Códigos de saída

| Código | Significado |
|---|---|
| 0 | Sucesso |
| 1 | Erro (argumento inválido, data malformada, arquivo de feriados ausente/inválido) — mensagem em stderr |

### Exemplos de invocação

```bash
# Contestação CPC, 15 dias úteis
python3 scripts/calcular_prazo.py --intimacao 03-06-2026 --prazo-dias 15

# Apelação atravessando o recesso forense
python3 scripts/calcular_prazo.py --intimacao 15-12-2026 --prazo-dias 15

# Com feriados locais do tribunal
python3 scripts/calcular_prazo.py --intimacao 10-11-2026 --prazo-dias 5 \
  --feriados feriados-tjmg-bh.json

# Prazo criminal (corre no recesso)
python3 scripts/calcular_prazo.py --intimacao 18-12-2026 --prazo-dias 5 --sem-recesso
```

## Dependências

- Python 3.8+ — **somente stdlib** (argparse, json, datetime). Sem rede.

## Por que script, não LLM?

`docs/progressive-disclosure.md` documenta o critério: lógica determinística crítica vai pra `scripts/`. Cálculo de dias úteis com feriados móveis (Carnaval, Páscoa, Corpus Christi) tem regras precisas — se o LLM erra um Domingo de Páscoa, perde-se prazo.
