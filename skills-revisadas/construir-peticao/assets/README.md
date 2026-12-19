# assets/ — Templates de saída de `construir-peticao`

Modelos prontos pra serem usados como **esqueleto da peça gerada**. A skill copia o esqueleto, preenche as variáveis com o conteúdo coletado nas Camadas 0-3, e devolve a peça final.

## Estrutura

```
assets/
└── modelos/
    ├── inicial-base.md            ← modelo geral de petição inicial
    ├── contestacao-base.md        ← modelo geral de contestação
    └── recurso-base.md            ← modelo de recurso (apelação, agravo)

Ainda não existem modelos próprios de mandado de segurança, embargos e alegações
finais: para essas peças, parta do modelo mais próximo e ajuste a estrutura.
```

## Convenção dos modelos

Cada arquivo segue o padrão:

```markdown
# [TIPO DE PEÇA]

> Variáveis em `{{nome_da_variavel}}` são substituídas pelo conteúdo coletado.
> Comentários em `<!-- ... -->` são orientações pro Claude na hora de redigir, não saem na peça final.

## EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA {{vara}} DA COMARCA DE {{comarca}} — {{tribunal}}

<!-- ajustar conforme o tribunal/grau de jurisdição. Se trabalhista: VARA DO TRABALHO; se federal: VARA FEDERAL. -->

{{qualificacao_partes}}

## I — Síntese

<!-- 1 parágrafo. Inclui: quem é, do que se trata, qual o pedido principal. Pensado pra IA judicial captar o caso em segundos. -->

{{sintese_executiva}}

## II — Dos fatos

{{fatos_numerados}}

## III — Do direito

{{fundamentacao_por_tese}}

## IV — Dos pedidos

{{pedidos_hierarquicos}}

## V — Do valor da causa e requerimentos finais

{{valor_causa}}

{{requerimentos_finais}}

Termos em que,
Pede deferimento.

{{local_data}}

{{advogado_oab}}
```

## Status

Existem três modelos (inicial, contestação, recurso). Se o perfil do escritório apontar uma pasta de modelos próprios, eles têm prioridade sobre estes.
