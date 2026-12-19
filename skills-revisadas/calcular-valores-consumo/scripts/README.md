# scripts/ — Cálculo determinístico de valores consumeristas

Os scripts desta pasta executam a **aritmética consumerista** sem delegar pro raciocínio do LLM. Repetição dobrada, correção, juros e valor da causa são determinísticos — erro aqui vira sub-pedido (perda de valor) ou super-pedido (sucumbência, CPC art. 86).

## Scripts

| Script | O que faz | Contrato |
|---|---|---|
| `calcular_valores_consumo.py` | Repetição (simples/dobrada — CDC art. 42 §único + EAREsp 676.608/RS), correção + juros, banda de dano moral STJ por sub-nicho, valor da causa e decisão JEC × Justiça Comum | CLI args → JSON em stdout |

## Status

✅ Implementado. Python 3.8+, **somente stdlib**. Determinístico: mesma entrada ⇒ mesma saída.

## Regra de ouro — índices econômicos são INPUT

O script **nunca embute valor de índice econômico** (IPCA, INPC, Selic, taxa legal, salário mínimo). Esses valores variam no tempo — o advogado (ou a skill, via pesquisa) informa o **percentual acumulado do período** e o **SM vigente**:

- `--correcao-acumulada-percent` — acumulado do índice (`--indice IPCA|INPC`) entre pagamento e atualização.
- `--taxa-legal-acumulada-percent` — acumulado da taxa legal (Selic − IPCA, Lei 14.905/2024) no período, quando `--juros taxa-legal-14905`.
- `--salario-minimo` — SM vigente no ano do ajuizamento (pra decisão JEC 40 SM / dispensa de advogado 20 SM).

Se omitidos, o cálculo sai **sem** aquela parcela e com `alertas` explícitos no JSON.

## Contrato de `calcular_valores_consumo.py`

### Inputs (CLI args)

| Arg | Tipo | Obrigatório | Default |
|---|---|---|---|
| `--tipo-pleito` | lista separada por vírgula: `repeticao`, `declaratoria`, `dano-moral`, `obrigacao-fazer` | Sim | — |
| `--valor-cobrado` | float (R$ total cobrado indevidamente) | Não | 0 |
| `--valor-pago` | float (R$ efetivamente pago — base da repetição) | Se `repeticao` | 0 |
| `--data-pagamento` | `DD/MM/AAAA` (data média se vários pagamentos; ou rode 1× por parcela) | Se `repeticao` | — |
| `--data-atualizacao` | `DD/MM/AAAA` | Se `repeticao` | — |
| `--repeticao-dobrada-aplicavel` | `true`\|`false` (EAREsp 676.608/RS — fato pós 30/03/2021, sem engano justificável) | Não | `false` |
| `--tipo-dano-moral` | slug do sub-nicho (ver abaixo) ou `outro` | Se `dano-moral` | — |
| `--indice` | `IPCA`\|`INPC` | Não | `IPCA` (Lei 14.905/2024) |
| `--correcao-acumulada-percent` | float (acumulado do índice no período — **input do usuário**) | Não* | — |
| `--juros` | `taxa-legal-14905`\|`1aoMes` | Não | `taxa-legal-14905` |
| `--taxa-legal-acumulada-percent` | float (acumulado da taxa legal — **input do usuário**) | Não* | — |
| `--valor-declaratoria` | float (parcelas a declarar inexigíveis) | Não | `cobrado − pago` |
| `--valor-obrigacao` | float (valor econômico da obrigação de fazer) | Não | 0 |
| `--salario-minimo` | float (SM vigente — **input do usuário**) | Não* | — |

\* Sem eles o cálculo sai parcial, com alerta.

**Juros `1aoMes`** (fatos anteriores a ago/2024): calculado pelo script — 1% simples por mês completo entre pagamento e atualização, sobre o principal corrigido.

### Slugs de `--tipo-dano-moral` (banda STJ parametrizada)

`negativacao` · `saude` (eletiva) · `saude-urgencia` · `saude-descredenciamento` · `telecom` (corte serviço essencial) · `cobranca-vexatoria` · `aereo` (overbooking) · `aereo-atraso-ate-4h` · `aereo-atraso-mais-4h` · `aereo-extravio-bagagem` · `bancario-fraude` · `bancario-cheque` · `bancario-desconto-conta-salario` · `ecommerce-nao-entrega` · `ecommerce-vicio` · `energia-corte` · `outro` (sem banda — calibrar manualmente)

Cobrança simples indevida sem repercussão = **mero dissabor** (não há slug — a skill recusa o pleito antes de chamar o script). A **calibragem fina** (vulnerabilidade, reincidência, Súmula 385, resolução parcial) é decisão do advogado — o script devolve só a banda (mínimo / mediana / máximo).

### Output (stdout JSON — resumido)

```json
{
  "pleitos": ["repeticao", "declaratoria", "dano-moral"],
  "repeticao": {
    "base_paga": 359.60, "em_dobro": true, "principal": 719.20,
    "principal_corrigido": 768.11, "juros": 65.29, "total_atualizado": 833.40
  },
  "declaratoria": {"valor_a_declarar_inexigivel": 359.60},
  "dano_moral": {
    "tipo": "cobranca-vexatoria",
    "banda_stj": {"minimo": 3000.0, "mediana": 5000.0, "maximo": 10000.0},
    "cenarios": [{"cenario": "minimo", "valor": 3000.0, "justificativa": "..."}, "..."]
  },
  "valor_da_causa": {"composicao": {"...": "..."}, "total": 6193.00},
  "competencia": {"decisao": "JEC", "teto_jec_40sm": 60720.0, "dispensa_advogado": true},
  "notas": ["..."], "alertas": []
}
```

### Códigos de saída

| Código | Significado |
|---|---|
| 0 | Sucesso |
| 1 | Argumentos inválidos (mensagem JSON clara — sem traceback) |
| 4 | Erro interno |

### Exemplo de invocação

```bash
python3 scripts/calcular_valores_consumo.py \
  --tipo-pleito repeticao,declaratoria,dano-moral \
  --valor-pago 359.60 --valor-cobrado 719.20 \
  --data-pagamento 10/08/2025 --data-atualizacao 09/06/2026 \
  --repeticao-dobrada-aplicavel true \
  --tipo-dano-moral cobranca-vexatoria \
  --correcao-acumulada-percent 6.8 --taxa-legal-acumulada-percent 8.5 \
  --valor-declaratoria 359.60 --salario-minimo 1518.00
```

## Dependências

- Python 3.8+ — **somente stdlib** (argparse, json, datetime).

## Por que script, não LLM?

- **Dobra do art. 42 §único** + correção + juros compostos de datas = aritmética encadeada; LLM erra centavos e o memorial perde credibilidade.
- **Bandas de dano moral STJ** hard-coded como parâmetro dão consistência — o LLM calibra em cima, não inventa a banda.
- **Decisão JEC × Comum** (40 SM) é limiar exato — errar joga a ação pro foro errado.
