# Roteador de modelos

Mod do Claude Code que classifica cada pedido e distribui o trabalho entre três modelos.

| Pedido | Quem pensa | Quem executa |
| --- | --- | --- |
| Simples | o modelo da sessão responde direto | Sonnet 5.5 (`executor-sonnet`) quando há trabalho com ferramentas |
| Complexo | o modelo da sessão (Opus 5.5 como padrão) | Opus 5.5 nas partes difíceis, Sonnet 5.5 nas mecânicas |
| Muito complexo | Fable 5.2 (`planejador`) faz o plano primeiro | Opus 5.5 e Sonnet 5.5, etapa por etapa |

Cada pedido é classificado por uma chamada rápida ao Haiku. A classificação aparece na linha de status.

Comandos: `/roteador` mostra o estado, `/roteador off` desliga, `/roteador on` liga.

Deixe a sessão em Opus 5.5 (`/model claude-opus-5-5`) para que ele seja o organizador padrão.
