# Revisão das Skills de Fabio — relatório final

Data: 19/12/2026. Escopo: 109 skills próprias ou instaladas pela sua conta. Ficaram de fora as oficiais da Anthropic, as da Vercel, a família threejs/phaser e outras puramente técnicas de terceiros.

Resultado: **79 skills revisadas** nesta pasta, cada uma pronta para subir no claude.ai (Configurações → Capacidades → Skills), mais as recomendações de remoção e desativação abaixo.

## 1. O que foi feito

| Frente | Skills | O que mudou |
|---|---|---|
| Duplicatas do Método Scribe + humanização | 12 | Fundiu cópias solta e de plugin em uma canônica. Dividiu as grandes em SKILL.md + `references/`. Descriptions encadeadas: estrutura → introdução → primeira escrita → editor → conclusão → título/descrição/bio |
| Duplicatas do Dr. Claudio | 8 | Fusão das versões solta (antiga, versão Cowork) e de plugin, recuperando método que tinha se perdido. Divisão das que passavam de 25 KB |
| Divisão das skills grandes | 9 | SKILL.md de 29–59 KB reduzido para 12–20 KB. O conteúdo foi movido literalmente para `references/` (286 de 287 títulos conferidos por script) |
| Só a description | 50 | 34 de uso geral + 16 do Dr. Claudio. Corpo intacto; description no formato o que faz / quando usar / quando não usar |

Antes e depois das principais:

| Skill | SKILL.md antes → depois |
|---|---|
| designer-de-jogos-aprendizagem | 59 KB → 16 KB (+9 references) |
| visual-law | 48 KB → 20 KB |
| despacho-administrativo | 46 KB → 19 KB |
| estrutura-de-livro-metodo-scribe | 31 KB → 9 KB |
| construir-peticao | 26 KB → 16 KB (fundida com a solta) |
| jusmanizer | 26 KB → 11 KB |
| humanizador-portugues | 9 KB + 20 KB (duas versões) → 8 KB + `references/padroes.md` |

Os critérios aplicados em todas foram:
- tirar a ênfase gritada (SEMPRE, NUNCA, MUST em caixa alta), mantendo como frase normal, e com o motivo, os limites reais: OAB, não inventar jurisprudência, memória de cálculo;
- descriptions sem "Use SEMPRE" e sem "Você é…";
- cada description aponta a skill vizinha para o que não é dela.

## 2. Problemas reais encontrados e corrigidos

- **humanizador-portugues (versão do plugin):**
  - mandava exibir em toda resposta um link de WhatsApp promocional ("fale com o Tedson"), que foi removido;
  - abria com um menu que a fazia escrever texto novo, em conflito com textos-humanos;
  - o exemplo do padrão do travessão tinha "antes" igual ao "depois";
  - a regra final estava corrompida.
- **gerar-contrato:** dizia que honorários abaixo da tabela da OAB são "nulos (art. 41)", em contradição com a própria referência da skill, que trata do aviltamento. O texto foi alinhado à referência e o bloqueio continua.
- **pesquisa-juridica, analisar-jurisprudencia, construir-peticao:** os exemplos traziam números de REsp, AgInt e AC com aparência de reais. Ganharam um aviso explícito de que são fictícios.
- **Descriptions do Dr. Claudio:** palavras quebradas ("acao- indenizatoria-consumo"). Também foi corrigida a frase sobre o EAREsp 676.608/RS, que falava em "má-fé presumida".
- **configurar-escritorio:** a versão solta gravava o perfil no Drive e a do plugin em `~/.claude`. A canônica aceita os dois e migra o arquivo antigo.

## 3. O que você precisa fazer no claude.ai (eu não consigo daqui)

As Skills da conta são sincronizadas e daqui eu só consigo lê-las. As ações abaixo são suas.

**3.1 Substituir pelas versões revisadas**: suba cada pasta desta pasta (`skills-revisadas/<nome>/`) no lugar da atual.

**3.2 Remover as duplicatas**, para que cada nome exista uma vez só:
- **Plugin `metodo-scribe`:** desative o plugin inteiro e fique com as 11 skills soltas revisadas.
- **Cópias soltas do Dr. Claudio:**
  - **antigas, a remover:** revisor-senior, construir-peticao, analisar-jurisprudencia, analisar-documentos, configurar-escritorio, analisar-contrato-consumo, analisar-fatura-cobranca, calcular-valores-consumo, replica-contestacao-consumidor;
  - **o que fica:** os plugins `dr-claudio-core` e `dr-claudio-consumidor-core`, atualizados com as pastas revisadas.
- **`modern-web-design`:** existe solta e dentro de `meta-skills`, com conteúdo idêntico. Remova uma das duas.

**3.3 Desativações recomendadas** (são sugestões; a decisão é sua):

| Skill | Motivo |
|---|---|
| introducao-metodo-eldes | Disputa os mesmos pedidos que introducao-de-livro. O conteúdo exclusivo dela foi preservado em `introducao-de-livro/references/metodo-eldes.md` |
| humanizer (inglês) | Concorre com humanizador-portugues. Mantenha só se você revisa texto em inglês |
| teach-me | Ensina só em inglês e árabe e foi sincronizada como o repositório inteiro, com 3,8 MB. Não incluí pasta para ela |
| analise-critica-de-contratos | É um prompt antigo, coberto por gerar-contrato e analisar-contrato-consumo. A description foi melhorada, caso você queira mantê-la |
| plugin marketing-juridico-claude (11 skills) | É de curso de terceiros. Se você não está no curso, desativar elimina várias colisões. Se mantiver, as descriptions editadas aqui se perdem na próxima atualização do plugin |
| chamoun-style, fabio-mentor-produtivo-style | São redundantes se você usa os Estilos do próprio app |

## 4. Pendências e pontos de atenção

- **Correções de corpo que ficaram só como recomendação** (estão em `_notas/diagnostico.md`):
  - jurisprudencia-ia cita uma skill "ELIS" que não existe.
  - voz-do-fabio cita personas que não têm skill.
  - assistente-juridico-licitacoes repete o corpo inteiro num "prompt final".
  - construtor-de-apresentacoes aponta para um caminho fixo do claude.ai.
- **Arquivos citados que não existem:** `assets/clausulas/` do gerar-contrato e os modelos de mandado de segurança, embargos e alegações finais do construir-peticao.
- **Skills que mudaram só a description:** o corpo ainda tem ênfase em caixa alta. Algumas usam links `../../docs/`, que só funcionam dentro do plugin.
- **Tamanho:** peters-inteligencia-pragmatica (21,8 KB), juiz (20,3 KB), analisar-jurisprudencia (20,5 KB) e visual-law (20,2 KB) estão no limite.
- **Disparo:** convém testar com frases reais os pares mais sensíveis:
  - "revisa esse capítulo": editor-de-livro × humanizador-portugues;
  - "revisa essa petição": revisor-senior × jusmanizer;
  - "busca jurisprudência": jurisprudencia-ia × pesquisa-juridica.
- **edicao-de-video:** a pasta inclui os 7,5 MB de assets originais sem alteração. Só o SKILL.md mudou.

## 4.1 licitacao-analyzer corrigida pela Lei 14.133/2021 (feito em 19/12/2026)

- **Nova regra de partida:** a skill começa definindo a lei aplicável pelas datas, com o regime de transição dos arts. 190, 191 e 193 e da LC 198/2023. As Leis 8.666, 10.520 e o RDC ficaram restritos aos contratos e processos de transição. Tomada de preços e convite em edital novo viram achado crítico.
- **Corrigido em `references/legislacao.md`:**
  - modalidades por objeto (art. 28), não por valor;
  - prazos do art. 55 por objeto e critério;
  - incisos dos arts. 74 e 75 (obra de arte é dispensa, não inexigibilidade);
  - limites de dispensa com a atualização anual (art. 182);
  - limite de 50% só para reforma (art. 125);
  - vigência dos arts. 105 a 114;
  - pagamento: o prazo de "30 dias" era da Lei 8.666 e saiu;
  - Decreto 11.246/2022 (trata de agentes, não do PNCP);
  - municípios pequenos (art. 176).
- **Súmulas do TCU:** os textos atribuídos às Súmulas 177, 222, 253 e 261 não correspondiam a elas e foram substituídos por paráfrases corretas. Acórdãos não conferidos saíram dos modelos de achado.
- **Ainda a conferir na fonte:** os valores de dispensa de 2026, os incisos X e XII a XVIII do art. 75, os prazos da IN SEGES/ME 77/2022 e a tabela de BDI do Acórdão 2.622/2013. Estão marcados `[conferir]` no arquivo.

## 5. Verificação feita

- `.claude/hooks/validar.py` rodou em todos os `.md`, `.json` e `.py` desta pasta e saiu com código 0. Ele confere o frontmatter, o `name` igual ao da pasta, a description com até 1024 caracteres, os links para `references/` existindo e a sintaxe.
- Nenhuma description começa com "Você é" ou "MISSÃO", e nenhuma tem "Use SEMPRE".
- As divisões foram conferidas por script, título a título, contra o original.
- Varredura de segredos (chaves de API) nos arquivos copiados: nada encontrado.
- **Não verificado:** o comportamento real de disparo no claude.ai, que depende de você subir as skills.

## 6. Onde está cada coisa

- `_notas/diagnostico.md`: tabela das 43 skills de uso geral, pares em conflito e sugestões de desativação.
- `_notas/dr-claudio.md`, `_notas/scribe-e-humanizacao.md`, `_notas/divisao.md`: o detalhe por frente, inclusive o que foi descartado de propósito.
- `_notas/descricoes.json`: as descriptions novas das skills que mudaram só de description.
- `_notas/divisao-scripts/`: os scripts que repetem a divisão e as checagens.
