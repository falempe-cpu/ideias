# Despachos: ponteiro para `despacho-administrativo`

A arquitetura, a redação e os modelos de despacho ficam na skill `despacho-administrativo` (Demanda → Questão → Contexto → Critério → Análise → Encaminhamento). Este arquivo não repete aquelas regras. Registra só o que a camada visual acrescenta quando o usuário escreve "use visual law" ou "use legal design" sobre um despacho.

Ordem quando os dois pedidos vierem juntos: `despacho-administrativo` redige ou revisa; `visual-law` aplica a camada visual sobre o resultado.

Modelo já validado pelo usuário prevalece. Quando o despacho seguir padrão aprovado (por exemplo, os despachos da ECP à SEGAFI sobre estimativa de despesa de eventos, no padrão do Despacho 31392/2026), a camada visual preserva a estrutura e só ajusta tipografia, tabelas e acabamento.

## O que a camada visual acrescenta

| Situação no despacho | Recurso |
|---|---|
| Três ou mais questões, despacho longo | Quadro Questão × Conclusão no lugar da abertura corrida |
| Várias providências | Tabela Responsável × Providência × Prazo (ou Quando) |
| Lista normativa de requisitos | Tabela Requisito × Situação (atendido, não atendido, não comprovado) × Documento |
| Datas decidem (prazo regulamentar, antecedência) | Linha do tempo em tabela Data × Evento × Documento |
| Valores, saldos, empenhos | Tabela com origem de cada número e linha de total em negrito |
| Despacho curto (movimentação, ciência, juntada) | Nada além de linguagem simples: sem quadro, sem título, sem tabela |

## Cuidados que continuam valendo

- Não converter "proponho" em "decido" nem o inverso: a competência decisória é do original.
- Não fixar prazo que o original não fixou; se fizer falta, apontar na Nota de revisão.
- Não antecipar manifestação de unidade que ainda não se pronunciou.
- Manter as referências a folhas, documentos e eventos do sistema.
- Preservar a numeração de parágrafos do original (na redação oficial, o despacho com mais de um parágrafo tem todos numerados) e conferir as remissões internas depois de reorganizar.
- Não trocar "deve" por "pode", nem o inverso: o verbo define se há obrigação ou faculdade.
- Despacho conjunto: assinaturas em ordem hierárquica decrescente; assinatura nunca isolada na última página.
- Tabela de valores, saldos e empenhos com a fonte de cada número (processo, evento, documento); os quadros "EM SÍNTESE" e de encaminhamento não levam número nem fonte.
- Convenções supletivas de forma (datas, tratamento, fecho) em `references/redacao-oficial.md`; padrão validado pelo usuário prevalece.
- Peças do TCE-ES e da ECP: Arial, modelo do órgão, sem travessão; cores só onde o modelo já prevê.

Exemplo calibrador de despacho antes e depois: `references/exemplos.md`.
