---
name: verificar
description: Confere uma entrega antes de dá-la por concluída. Compara o pedido com o resultado, roda os validadores, aplica o checklist do tipo de entrega e corrige até passar, em no máximo 3 rodadas. Use ao terminar qualquer entrega não trivial (página, peça jurídica, curso, capítulo, skill, código) ou quando o usuário pedir "verifica", "confere", "revisa antes de mandar". Não use para respostas curtas de conversa.
---

# Verificar

O objetivo é provar com evidência que a entrega cumpre o pedido. Se não cumprir, corrija.

## 1. Critério de pronto

Releia o pedido original do usuário, não o seu resumo dele, e liste em até 5 itens o que precisa ser verdade na entrega. Inclua os requisitos implícitos óbvios: idioma, formato e público.

## 2. Checagens automáticas

Rode o validador nos arquivos tocados:

```bash
python3 .claude/hooks/validar.py <arquivos>
```

Se existirem testes, lint ou build no projeto, rode também.

## 3. Checklist por tipo de entrega

**Página HTML ou app web**
- Renderize com Playwright em 1280×800 e em 390×844 (celular) e olhe a captura de tela. Procure texto cortado, sobreposição, contraste ruim e quadros vazios.
- Abra o console do navegador: zero erros.
- Teste os links, botões e formulários principais.

**Peça jurídica ou parecer**
- Refaça cada cálculo de forma independente, com script quando possível. Os números do texto têm de bater com a memória de cálculo.
- Prazos: confira a contagem (dias úteis ou corridos, termo inicial).
- Toda jurisprudência e todo dispositivo de lei citados precisam ter sido conferidos na fonte. O que não foi conferido vai marcado `[conferir]`.
- Pedidos coerentes com a causa de pedir. Partes e valores consistentes do início ao fim.

**Texto (capítulo, curso, post, artigo)**
- Cobre todos os tópicos pedidos, na ordem e na extensão combinadas.
- Voz e registro certos para o público. Sem traços óbvios de IA: listas vazias, "vale ressaltar", fechamento moralista.
- Fatos, datas e nomes conferidos.

**Skill (SKILL.md)**
- A `description` diz o que faz, quando usar e quando não usar, com no máximo 1024 caracteres.
- Os arquivos de `references/` citados existem. O SKILL.md fica abaixo de cerca de 500 linhas.
- Teste mental: três pedidos realistas disparariam esta skill, e não outra parecida?

**Código**
- Rode o código de verdade no caminho feliz e em pelo menos um caso de erro.

## 4. Corrigir e repetir

Para cada item que falhou: corrija e repita só a checagem afetada. No máximo 3 rodadas.

## 5. Relato final

Termine com um bloco curto:

```
Verificado: <o que foi checado e como>
Pendente: <o que não passou ou não deu para checar — ou "nada">
```
