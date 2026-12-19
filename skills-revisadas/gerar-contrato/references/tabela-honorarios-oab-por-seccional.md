# Tabela de honorários OAB por seccional — guia de uso

> Referência da trava 🚨 do `gerar-contrato`: "honorários abaixo da tabela mínima da seccional — skill não gera".
> Este arquivo **não reproduz valores** (cada seccional publica e atualiza a sua) — ensina onde buscar e como aplicar.

---

## O que estabelece

- Cada **seccional da OAB** publica sua tabela de honorários mínimos por ato/causa (petição inicial, contestação, recurso, consulta, contrato de honorários por área etc.), atualizada por resolução própria — a fonte é o **site da seccional** do estado onde o serviço será prestado.
- A tabela é **piso de referência**, não teto: fixar honorários muito abaixo dela expõe o advogado à pecha de **aviltamento/captação de clientela**, vedada pelo Estatuto da Advocacia (Lei 8.906/1994) e pelo Código de Ética e Disciplina da OAB — conferir os dispositivos vigentes na fonte oficial antes de citar.
- Parâmetros gerais de fixação: Lei 8.906 art. 22 (direito aos honorários) e os critérios clássicos do Código de Ética (relevância, valor econômico, complexidade, tempo, competência do profissional, praxe local).
- Valores frequentemente expressos em **URH** (unidade de referência da seccional) ou percentuais do proveito econômico — verificar a unidade e a data-base da tabela consultada.

## Como aplicar nesta skill

1. **Contrato de honorários em geração:** a skill pergunta a seccional (do perfil do escritório) e pede ao advogado o valor de referência da tabela pro ato contratado — ou orienta a consulta no site da seccional. Valor pactuado abaixo do mínimo → trava 🚨: a skill **não gera** e explica o risco disciplinar.
2. **Honorários de êxito (quota litis):** percentual deve manter razoabilidade com o proveito do cliente — o Código de Ética traz limites e vedações (ex.: honorários que superem a vantagem do cliente); a skill sinaliza pra conferência.
3. **Registro na saída:** o contrato gerado anota em comentário interno qual tabela/data-base foi usada como referência — auditabilidade pra revisão futura.
4. Tabelas consultadas com frequência podem ser cadastradas via [[base-conhecimento]] (`tabelas/`) com data da consulta — entrada velha (mais de 1 ano) é tratada como suspeita.

## Armadilhas

- **Assumir que existe "tabela nacional" com valores únicos.** Existem diretrizes gerais, mas os valores são por seccional — usar a do estado errado gera piso errado.
- **Tratar a tabela como teto** e "corrigir" honorários livremente pactuados acima dela — acima do mínimo a liberdade contratual impera (com os limites éticos de proporcionalidade).
- **Usar tabela desatualizada.** Resoluções de reajuste saem periodicamente; valor defasado pode ficar abaixo do mínimo vigente sem ninguém notar.
- **Esquecer o desconto disfarçado.** Parcelamento agressivo, isenções e "promoções" podem configurar aviltamento mesmo com valor nominal acima do piso — a análise é do conjunto.
- **Comparar êxito puro com o piso de valor fixo.** Contrato 100% quota litis se mede pelos limites éticos do êxito, não pela linha de valor fixo da tabela — misturar as réguas gera falso 🚨.

> ⚠️ Apoio interno da skill — confira a tabela vigente e os dispositivos éticos na fonte oficial da seccional antes de citar em peça ou contrato.
