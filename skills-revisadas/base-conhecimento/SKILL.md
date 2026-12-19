---
name: base-conhecimento
description: "Monta e cura a base de conhecimento do escritório que dá a cara da casa às outras skills Dr. Cláudio: petições-modelo, catálogo de teses, jurisprudência preferida (já conferida), doutrina catalogada, glossário e tabelas de honorários, com anonimização. Use quando o advogado disser \"cadastra esta petição como modelo\", \"organiza nossas teses\", \"guarda essa decisão na base\", \"alimenta o Dr. Cláudio\", \"sessão de organização\", \"as respostas não têm a cara do escritório\". Não use para identidade, voz e padrões do escritório (configurar-escritorio), para buscar jurisprudência nova (pesquisa-juridica) nem para analisar uma decisão (analisar-jurisprudencia)."
metadata:
  type: skill
  area: nucleo
  versao: 0.2.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
  precisa_perfil_escritorio: true
  gera_peca_publica: false
  manipula_dados_pessoais: true
  camadas_elicitation_usadas: [T1, T2, T3]
  bundled_resources:
    references: true
    assets: true
    scripts: false
  gera_texto_livre: false
---

# Base de Conhecimento

> O **cérebro jurídico** do escritório — teses padrão, petições modelo, jurisprudência preferida, glossário interno. As outras skills leem esta base pra falar como o escritório fala, citar o que o escritório já consagrou, e propor o que o escritório já ganhou.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Depois do setup inicial, pra começar a alimentar o banco com casos reais.
- Sessão regular de organização (mensal/trimestral).
- Após um caso ganho com tese inédita — capturar pra reuso futuro.
- Outra skill detectou lacuna ("não tenho modelo de `<X>` na sua base") e ofereceu chamar.
- Quando o advogado quer **substituir** um modelo antigo por versão revisada.

**NÃO use quando:**
- Perfil do escritório ainda não existe → use [[configurar-escritorio]] antes.
- A demanda é **gerar** peça nova — esta skill **alimenta**; [[construir-peticao]] **usa**.
- A demanda é só **analisar** uma decisão sem catalogar → use [[analisar-jurisprudencia]].

## 2. Fluxo passo a passo

### Passo 1 — Camada 1 (triagem)
Pergunta:

> "O que você quer fazer?
> 1. **Ingerir modelo de peça** (upload de petição/contrato real pra catalogar).
> 2. **Cadastrar tese** (estrutura nova de argumentação pra reuso).
> 3. **Curar jurisprudência preferida** (cadastrar decisões que o escritório consagrou).
> 4. **Manter glossário** (termos próprios, expressões da casa, formas preferidas).
> 5. **Cadastrar tabela** (tabela de honorários OAB seccional, tabela de valores de causa, índices)."

5 sub-fluxos. Cada um detalhado abaixo.

### Passo 2 — Sub-fluxos (5 modos)

A escolha do Passo 1 ramifica em 5 sub-fluxos. Cada um abaixo (numerados 2.1 a 2.5) executa os passos internos da sua respectiva escolha. Os Passos 3-5 são transversais a todos os sub-fluxos.

### Sub-fluxo 2.1 — Ingestão de modelo

#### 2.1.1 — Camada 2 (estratégico)
- "Cola a peça/contrato ou aponta o arquivo (.md / .docx / .pdf)."
- "Que tipo de peça? (inicial, contestação, recurso, parecer, contrato de honorários, etc.)"
- "Que área? (previdenciário, trabalhista, …)"

#### 2.1.2 — Camada 3 (tático)
- **Ação:** lê o documento; identifica estrutura (cabeçalho, qualificação, fatos, fundamentação, pedidos, valor da causa).
- **Ação:** identifica e **isola** dados de cliente (CPF/CNPJ, nome, endereço, dados sensíveis) — propõe **anonimização** antes de catalogar:
  > "Detectei dados de cliente real. Vou anonimizar (José Silva → AUTOR/CLIENTE; CPF 123.456.789-00 → [CPF]; endereço → [ENDEREÇO]) antes de salvar. Confirma?"
- **Ação:** propõe metadados pra catalogação:
  - Tipo de peça
  - Área e sub-área
  - Tese central (extraída do "Do Direito")
  - Tribunal de uso original (se mencionado)
  - Resultado conhecido (ganho / perdido / em curso / desconhecido) — pergunta
  - Tags livres
- **Ação:** salva em `~/.claude/plugins/config/dr-claudio/base/peticoes-modelo/<area>/<tipo>/<slug>.md`.

### Sub-fluxo 2.2 — Cadastrar tese

#### 2.2.1 — Camada 2
- "Cola a tese ou descreve em texto livre."
- "Tese é **defensiva** (rebate pedido), **ofensiva** (sustenta pedido), **processual** (preliminar, nulidade), ou **mista**?"
- "Área?"

#### 2.2.2 — Camada 3
- **Ação:** estrutura a tese em formato IRAC compacto:
  - **Issue** (questão que a tese responde).
  - **Rule** (fundamento — norma + súmula/tema + doutrina).
  - **Application típica** (como a tese se aplica em casos comuns).
  - **Distinções** (quando a tese **não** se aplica).
- **Ação:** vincula a:
  - Petições-modelo onde a tese foi usada (ref. cruzada com sub-fluxo 1).
  - Jurisprudência preferida que a sustenta (ref. cruzada com sub-fluxo 3).
- **Ação:** salva em `~/.claude/plugins/config/dr-claudio/base/teses/<area>/<slug>.md`.

### Sub-fluxo 2.3 — Curar jurisprudência preferida

#### 2.3.1 — Camada 2
- "Cola a decisão ou aponta arquivo. Qual a tese que ela ancora?"

#### 2.3.2 — Camada 3
- **Ação:** chama [[analisar-jurisprudencia]] em modo curatorial pra extrair ratio + força + vitalidade.
- **Ação:** propõe metadados:
  - Tribunal, relator, data, número
  - Tese ancorada (vincula ao catálogo de teses)
  - Força (já avaliada por analisar-jurisprudencia)
  - Vitalidade (já avaliada por analisar-jurisprudencia)
  - Tags
- **Ação:** exige conferência de autenticidade em **fonte primária** (site do tribunal / DJe, com inteiro teor) antes de catalogar — pra evitar entrar decisão inexistente no banco do escritório. O MCP Descrybe (base de direito americano) só serve como verificação complementar quando houver base BR compatível — hoje não há.
- **Ação:** salva em `~/.claude/plugins/config/dr-claudio/base/jurisprudencia/<area>/<slug>.md`.

### Sub-fluxo 2.4 — Manter glossário

#### 2.4.1 — Camada 2
- "Termo ou expressão? Forma preferida do escritório?"
- "É **uniformização interna** (todo mundo escreve igual) ou **vocabulário de marca** (forma autoral do escritório)?"

#### 2.4.2 — Camada 3
- **Ação:** registra entrada no glossário:
  - Termo
  - Forma preferida
  - Forma vetada (se houver)
  - Justificativa
  - Exemplo de uso
- **Ação:** salva em `~/.claude/plugins/config/dr-claudio/base/glossario.md`.

### Sub-fluxo 2.5 — Cadastrar tabela

#### 2.5.1 — Camada 2
- "Tipo de tabela? (honorários OAB, valor da causa por tipo, índices, …)"
- "Cola a tabela ou aponta arquivo."

#### 2.5.2 — Camada 3
- **Ação:** estrutura em JSON ou markdown estruturado.
- **Ação:** valida formato (linhas/colunas consistentes).
- **Ação:** salva em `~/.claude/plugins/config/dr-claudio/base/tabelas/<slug>.json` (ou `.md`).

### Passo 3 (transversal a todos os sub-fluxos) — Confirmação
- Apresenta o que vai ser salvo (markdown estruturado).
- Pergunta: "Salvar? Editar antes? Cancelar?"

### Passo 4 — Indexação
- **Ação:** atualiza `~/.claude/plugins/config/dr-claudio/base/INDEX.md` — índice da base pra outras skills navegarem rápido.
- **Ação:** atualiza contadores (peças por área, teses por área, jurisprudência por área).

### Passo 5 — Entrega
- Confirmação do que foi salvo.
- Sugestões:
  - "Quer cadastrar mais? (mantém a sessão aberta)"
  - "Ver o INDEX completo da base?"
  - "Rodar `/dr-claudio:status` pra ver o estado geral?"

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Modo (1-5) | T1 | Sim | "O que vai cadastrar?" | Menu. |
| 2 | Conteúdo (peça, tese, decisão, termo, tabela) | T2 | Sim | (varia por modo) | Não prossegue. |
| 3 | Área | T2 | Sim | "Que área?" | Pergunta. |
| 4 | Sub-tipo | T2 | Sim | "Tipo dentro da área?" | Pergunta. |
| 5 | Metadados específicos | T3 | Variável | (varia por modo) | Skill propõe + advogado revisa. |
| 6 | Confirmação de anonimização | T3 | Cond. | "Detectei dados de cliente. Anonimizar antes?" | Padrão: anonimizar. |
| 7 | Vínculos cruzados | T3 | Opcional | "Vincular a tese / petição / jurisprudência já cadastrada?" | Pula. |

## 4. Outputs

### Saída principal: entrada catalogada na base

- **Formato:** markdown estruturado (ou JSON pra tabelas), salvo em `~/.claude/plugins/config/dr-claudio/base/`.
- **Estrutura por sub-fluxo:**

**Petição modelo:**
```
~/.claude/plugins/config/dr-claudio/base/peticoes-modelo/<area>/<tipo>/<slug>.md
```
Conteúdo: frontmatter (tipo, área, tese, tribunal, resultado, tags) + corpo anonimizado.

**Tese:**
```
~/.claude/plugins/config/dr-claudio/base/teses/<area>/<slug>.md
```
Conteúdo: IRAC compacto + vínculos.

**Jurisprudência:**
```
~/.claude/plugins/config/dr-claudio/base/jurisprudencia/<area>/<slug>.md
```
Conteúdo: metadados + ratio + força + vitalidade + ementa.

**Glossário:**
```
~/.claude/plugins/config/dr-claudio/base/glossario.md
```
Conteúdo: tabela termo × forma preferida × forma vetada × justificativa.

**Tabelas:**
```
~/.claude/plugins/config/dr-claudio/base/tabelas/<slug>.json
```

- **Critério de aceite:**
  - [ ] Dados de cliente anonimizados (em peças e parecerees-modelo).
  - [ ] Frontmatter completo com tags pra indexação.
  - [ ] Vínculo cruzado quando há (tese ↔ jurisprudência ↔ peça-modelo).
  - [ ] Decisões conferidas em fonte primária (site do tribunal/DJe) antes de entrar no banco (sub-fluxo 3).
  - [ ] INDEX.md atualizado.

### Saídas auxiliares

- **INDEX.md atualizado** — índice mestre da base do escritório.
- **Contadores** — quantas peças por área, quantas teses, quantas decisões.
- **Diff visual** quando há substituição de modelo antigo por novo.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills (contrato de entrada)

- `peca_anonimizada` (de qualquer skill geradora — construir-peticao, redigir-parecer, gerar-contrato — quando o advogado quer arquivar peça acabada de gerar como novo modelo): markdown + metadados.
- `tese_consolidada` (de [[analisar-jurisprudencia]] em modo curatorial): estrutura IRAC.
- `decisao_verificada` (de [[analisar-jurisprudencia]]): decisão com ratio + força + vitalidade.

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[configurar-escritorio]] | Fallback (cond.) | 1 | Se perfil ausente |
| [[analisar-jurisprudencia]] | Sequential | 2.3.2 | Sempre no sub-fluxo 3 (curar jurisprudência) — pra extrair ratio + força + orientar conferência em fonte primária |
| [[extrair-fatos]] | Conditional | 2.1.2 | Se modelo ingerido tem narrativa que se beneficia de re-estruturação pra modelo limpo |

### 5.3 Skills que chamam esta

- [[configurar-escritorio]] — Passo 6, oferece após setup inicial.
- Todas as skills geradoras (construir-peticao, redigir-parecer, gerar-contrato) podem oferecer cadastrar resultado como modelo após entrega.
- Invocação direta do advogado em sessões regulares de organização.

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Perfil ausente | Passo 1 | Fallback | "Preciso conhecer o escritório antes de organizar base." |
| Modelo com dados sensíveis não anonimizados | T3 | Bloqueante (LGPD) | "Detectei [N] dados sensíveis. Sem anonimização, não salvo. Aplicar?" |
| Decisão (sub-fluxo 3) sem conferência em fonte primária | T3 | ⚠️ Pede confirmação | "Decisão ainda não conferida no site do tribunal/DJe. Confirme fonte primária antes de catalogar — vamos cadastrar com flag de 'não-verificada' até confirmação?" |
| Tese duplicada (já existe com a mesma issue) | T3 | Oferece merge | "Já existe tese parecida: `<slug>`. Quer: (a) atualizar a existente, (b) cadastrar como variação, (c) cancelar?" |
| Modelo de tipo inexistente | T2 | Sugere catálogo | "Tipo `<X>` não está catalogado. Quer cadastrar tipo novo + esse modelo de uma vez?" |
| Glossário com conflito (termo já tem forma diferente cadastrada) | T3 | Pede decisão | "`<termo>` já está como `<X>`. Você quer `<Y>` agora — substituir ou marcar como sinônimo?" |
| Tabela com formato inconsistente | T3 | Marca + aceita parcial | "Algumas linhas têm formato diferente. Posso salvar o que está bem-formado e marcar o resto pra revisão?" |

## 7. Exemplos reais

### Exemplo 1 — Ingestão de petição-modelo após caso ganho

**Cenário:** Advogada trabalhista ganhou contestação no caso do Exemplo 1 de `construir-peticao`. Quer catalogar a peça como modelo pra reuso futuro.

**Diálogo abreviado:**

> [T1] Skill: "O que vai cadastrar?" [menu]
> Adv: "1 — Modelo de peça."
>
> [T2] Skill: "Cola a peça ou aponta arquivo. Tipo? Área?"
> Adv: [cola] "Contestação trabalhista, polo passivo."
>
> [T3] Skill: [lê] "Detectei dados de cliente real: razão social `Indústria XYZ S.A.`, CNPJ `12.345.678/0001-99`, endereço completo. Detectei também nome do reclamante e CPF. Vou anonimizar antes de salvar:
> - Indústria XYZ S.A. → [RECLAMADA]
> - CNPJ → [CNPJ_RECLAMADA]
> - João da Silva → [RECLAMANTE]
> - CPF → [CPF_RECLAMANTE]
> - Endereço → [ENDERECO_RECLAMADA]
>
> Confirma?"
> Adv: "Confirma."
>
> Skill: "Metadados propostos:
> - Tipo: contestação
> - Área: trabalhista
> - Sub-área: defesa empregador
> - Tese central: 'cartão de ponto íntegro neutraliza horas extras (Súmula 338 TST)'
> - Tribunal: Vara do Trabalho de São Paulo
> - Resultado conhecido: 🟢 Ganha (improcedência total — sentença DD/MM/2026)
> - Tags: cartão-de-ponto, sumula-338-tst, polo-passivo, industria-media
>
> Vincular à tese 'integridade-cartao-ponto-sumula-338' (já cadastrada)? Sim/Não."
> Adv: "Sim."
>
> [Passo 4] Skill: "INDEX atualizado. Você agora tem 12 modelos de contestação trabalhista no banco."

**Saída final (estrutura do arquivo gerado):**

```
~/.claude/plugins/config/dr-claudio/base/peticoes-modelo/trabalhista/contestacao/sumula-338-cartao-ponto-industria-media.md
```

```markdown
---
tipo: contestacao
area: trabalhista
sub_area: defesa_empregador
tese_central: integridade-cartao-ponto-sumula-338
tribunal_uso_original: Vara do Trabalho de São Paulo
resultado: ganha
data_decisao_original: 2026-MM-DD
tags: [cartao-de-ponto, sumula-338-tst, polo-passivo, industria-media]
vinculos:
  teses: [integridade-cartao-ponto-sumula-338]
  jurisprudencia: [sumula-338-tst, ag-int-resp-1234567-stj]
data_cadastro: 2026-06-05
versao: 1.0
---

# Contestação trabalhista — Polo passivo (Súmula 338 / cartão de ponto)

(Peça anonimizada — modelo de referência. Substituir variáveis `[X]` por dados do caso real.)

EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DO TRABALHO DA [N]ª VARA DO TRABALHO DE [COMARCA]

[RECLAMADA], pessoa jurídica de direito privado, com sede na [ENDERECO_RECLAMADA], inscrita no CNPJ sob o nº [CNPJ_RECLAMADA], por seu advogado abaixo assinado [...]

[...peça anonimizada completa...]
```

---

### Exemplo 2 — Curar decisão de TRF-3 vinda de pesquisa-juridica

**Cenário:** Advogado de previdenciário pesquisou jurisprudência e quer adicionar uma decisão favorável do TRF-3 ao banco do escritório.

**Diálogo abreviado:**

> [T1] Skill: "O que vai cadastrar?"
> Adv: "3 — Curar jurisprudência."
>
> [T2] Skill: "Cola decisão. Qual tese ela ancora?"
> Adv: "AC 5012345-50.2022.4.03.6000, tese da declaração de sindicato como início de prova material em segurada especial rural."
>
> [T3] Skill: [chama analisar-jurisprudencia em modo curatorial]
>
> analisar-jurisprudencia retorna:
> - ⚠️ Conferência em fonte primária pendente (decisão recente — confirmar no site do TRF-3)
> - Ratio extraído manualmente do texto colado
> - Força: 1 (acórdão TRF, persuasão regional)
> - Vitalidade: a confirmar (decisão recente, sem citações ainda)
>
> Skill: "Decisão ainda não conferida em fonte primária. Posso catalogar com **flag de não-verificada** até você confirmar no site do tribunal. Ok?"
> Adv: "Ok, tenho o PDF do tribunal — vou checar."
>
> Skill: "Metadados propostos:
> - Tribunal: TRF-3
> - Número: 5012345-50.2022.4.03.6000
> - Relator: [extraído do texto]
> - Data: 2025-MM-DD
> - Tese ancorada: 'declaracao-sindicato-inicio-prova-material'
> - Força: 1 (regional)
> - Vitalidade: a confirmar
> - Status: ⚠️ NÃO-VERIFICADA (PDF a conferir)
> - Tags: previdenciario, segurada-especial-rural, sumula-149-stj, declaracao-sindicato"
>
> Adv: "Salva."
>
> [Passo 4] INDEX atualizado.

**Saída final:**

```
~/.claude/plugins/config/dr-claudio/base/jurisprudencia/previdenciario/trf3-5012345-50-2022-declaracao-sindicato.md
```

```markdown
---
tribunal: TRF-3
numero: 5012345-50.2022.4.03.6000
relator: [extraído]
data: 2025-MM-DD
tese_ancorada: declaracao-sindicato-inicio-prova-material
forca: 1
vitalidade: a-confirmar
verificacao_fonte_primaria: pendente
status: ⚠️ NAO-VERIFICADA
tags: [previdenciario, segurada-especial-rural, sumula-149-stj, declaracao-sindicato]
data_cadastro: 2026-06-05
---

# AC 5012345-50.2022.4.03.6000 — TRF-3

## Ratio decidendi
[extraído]

## Aplicabilidade
[contexto regional]

## ⚠️ Atenção
Conferência pendente. Confirmar fonte primária (site do TRF-3 / PDF oficial, com inteiro teor) antes de citar em peça.
```

## 8. Notas éticas e jurídicas

- **LGPD em modelos:** dados de cliente em peças/contratos modelos **devem ser anonimizados** antes de catalogar. Skill faz isso por default e bloqueia salvar com dados crus.
- **Sigilo profissional:** modelos anonimizados não violam sigilo (dados pessoais e identificadores removidos). Mas **estratégias inéditas** vinculadas a cliente identificável ficam fora — skill avisa.
- **Verificação de jurisprudência:** decisões entram no banco do escritório com flag de verificação em **fonte primária** (site do tribunal / DJe, inteiro teor conferido pelo advogado). O MCP Descrybe (base de direito americano) só entra como verificação complementar quando houver base BR compatível — hoje não há. Decisões não-verificadas ficam marcadas — evita propagação de "alucinações" jurisprudenciais dentro do próprio banco do escritório.
- **Autoria intelectual:** se o escritório catalogar modelos vindos de outros advogados (parceiros, consultorias), registra atribuição.
- **Responsabilidade técnica:** a base é instrumento. Decisão de usar X modelo / Y tese / Z decisão em um caso novo é do advogado responsável.
- **Privacidade:** base é local. Nada sai do ambiente do escritório.

---

## Recursos bundled

- `assets/templates/peca-modelo-frontmatter.md` — esqueleto de frontmatter pra peças (a popular).
- `assets/templates/tese-irac-compacto.md` — esqueleto de tese (a popular).
- `assets/templates/jurisprudencia-cadastro.md` — esqueleto de decisão (a popular).
- `references/anonimizacao-automatica-regex.md` — padrões pra detecção e substituição de dados de cliente (a popular).
- `references/INDEX-modelo.md` — exemplo de INDEX.md mestre da base do escritório (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
