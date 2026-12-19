# Linguagem simples: parâmetros, métricas e base normativa

Complementa a seção "Linguagem simples" da SKILL.md. Ler quando a peça se dirigir a leitor leigo, quando o usuário pedir os índices de leiturabilidade, ou quando for preciso justificar uma simplificação.

Princípio: os números servem ao leitor, não o contrário. Frase clara de 30 palavras dirigida a juiz não precisa ser cortada só para caber na faixa. Os parâmetros apontam onde olhar; a decisão é de leitura.

## 1. Parâmetros por tipo de leitor

| Elemento | Petição (juiz, assessor) | Despacho, parecer, nota técnica, ofício | Leitor leigo (cidadão, cliente) |
|---|---|---|---|
| Frase | 15 a 20 palavras; até 25 aceitável; acima de 40, dividir | Igual | 10 a 15 palavras; acima de 25, dividir |
| Parágrafo | Até 6 linhas na página (em Sitka Text 12, cerca de 70 a 80 palavras); acima de 8 linhas, dividir | Até 150 palavras e 8 frases | Até 50 palavras em 3 frases |
| Tópicos por parágrafo | Um | Um | Um |
| Siglas por página | Até 3 | Até 3 | Evitar; nome por extenso |
| Termo técnico | Mantém; explica se o leitor puder não conhecer | Mantém; explica na 1ª ocorrência | Substitui ou explica sempre |

Exceção ao limite de parágrafo: unidade indivisível (transcrição de cláusula, memória de cálculo, citação literal). Nesses casos, dividir quebra o sentido; manter e usar recurso visual (recuo de citação, tabela).

## 2. As 11 métricas de complexidade

Cada métrica aponta um tipo de esforço que o texto impõe. As faixas são critério operacional desta skill, calibrado pelas referências da seção 6; não são norma.

| # | Métrica | Como medir | Sinal de alerta | Por que pesa |
|---|---|---|---|---|
| 1 | Média de palavras por frase | Palavras ÷ frases | Acima de 25 | Frase longa obriga a segurar mais informação na memória de trabalho antes de fechar o sentido |
| 2 | Frase mais longa | Contagem da maior frase | Acima de 40 | Uma frase muito longa basta para o leitor perder o fio e reler |
| 3 | Palavras antes do verbo principal | Contagem até o verbo da oração principal | Acima de 10 | O leitor não sabe o que está sendo afirmado até encontrar o verbo; tudo antes dele fica em suspenso |
| 4 | Parágrafos acima do limite | Comparar com a seção 1 | Qualquer ocorrência | Bloco denso desestimula a leitura e esconde o ponto principal |
| 5 | Sílabas por palavra | Sílabas ÷ palavras | Média acima de 2,3 | Palavra longa custa mais para reconhecer; é o segundo componente do índice de Flesch |
| 6 | Voz passiva e sujeito indeterminado | Contar construções "foi + particípio", "-se" apassivador | Mais de uma por parágrafo | Esconde quem agiu ou deve agir, que é justamente o que o decisor precisa saber |
| 7 | Nominalizações | Contar "proceder à", "efetuar", "realizar a" + substantivo em -ção, -mento, -ância | Mais de 2 por 100 palavras | O verbo vira substantivo e a frase perde a ação; a Lei 15.263/2025 manda evitar substantivo no lugar de verbo |
| 8 | Negações por frase | Contar "não", "nem", "nunca", "in-", "des-" com sentido negativo | Duas ou mais na mesma frase | Cada negação exige uma inversão mental; duas juntas geram erro de leitura |
| 9 | Subordinadas encadeadas | Contar orações dependentes numa frase | Três ou mais | Encadeamento de "que", "o qual", "cujo" força o leitor a montar a árvore da frase |
| 10 | Variedade lexical (TTR) | Tipos ÷ ocorrências de palavras de conteúdo, em janelas de 100 palavras (média das janelas) | Queda pequena após a revisão é esperada; alta excessiva em peça jurídica | Em texto técnico, TTR alto costuma indicar sinônimos para o mesmo conceito ("contrato", "avença", "pacto"): o leitor pode achar que são coisas diferentes |
| 11 | Siglas e palavras fora do vocabulário comum | Contagem por 100 palavras | Mais de 3 siglas por página; para leigo, qualquer termo fora do critério CorPop sem explicação | Sigla e palavra rara interrompem o reconhecimento automático da leitura |

Sobre o TTR: ele cai naturalmente quando o texto cresce, por isso só se compara antes e depois em janelas do mesmo tamanho (100 palavras). Nunca usar o TTR como meta isolada.

## 3. Índice de Flesch adaptado ao português (Flesch-PT)

Adaptação de Martins et al. (1996) para o português brasileiro:

```
Flesch-PT = 248,835 − (1,015 × palavras por frase) − (84,6 × sílabas por palavra)
```

| Faixa | Leitura | Escolaridade aproximada (Martins et al., 1996) |
|---|---|---|
| 75 a 100 | Muito fácil | Anos iniciais do ensino fundamental |
| 50 a 75 | Fácil | Anos finais do ensino fundamental |
| 25 a 50 | Difícil | Ensino médio e superior |
| 0 a 25 | Muito difícil | Áreas acadêmicas específicas |

Limites do índice: mede só extensão de frase e de palavra. Não mede ordem das ideias, coesão, termo técnico, ambiguidade nem arquitetura. Peça jurídica bem escrita costuma ficar na faixa "difícil" pela terminologia inevitável. Por isso o índice serve para comparar antes e depois da mesma peça, nunca como nota absoluta nem como promessa ao usuário.

## 4. Roteiro de cálculo (só quando o usuário pedir os índices)

1. **Recortar o texto medido.** Excluir endereçamento, qualificação, fecho, assinatura, transcrições literais (lei, ementa, doutrina, cláusula) e tabelas. Esses trechos não são redação do autor e distorcem a medida nos dois sentidos.
2. **Segmentar frases** por ponto final, interrogação e exclamação. Ponto e vírgula não encerra frase. Abreviaturas ("art.", "fls.", "nº", "Dr.") não contam como fim de frase.
3. **Contar palavras e sílabas.** Números, datas e valores contam como uma palavra de uma sílaba.
4. **Calcular** as métricas 1, 2, 5 e 10 e o Flesch-PT, para o original e para a versão revisada, com o mesmo recorte.
5. **Relatar** no item 5 da Nota de revisão: Flesch-PT antes → depois; média de palavras por frase antes → depois; frase mais longa antes → depois (com as primeiras palavras dela); TTR médio antes → depois. Declarar que a contagem de sílabas é aproximada.

Contagem aproximada em Python (heurística por grupos vocálicos; erra em hiatos como "dia", "saúde", o que é aceitável porque o erro se repete igual no antes e no depois):

```python
import re

VOGAIS = "aeiouáéíóúâêôãõàüy"

def silabas(palavra: str) -> int:
    grupos = re.findall(f"[{VOGAIS}]+", palavra.lower())
    return max(1, len(grupos))

def indices(texto: str) -> dict:
    abrev = r"\b(art|arts|fls?|n[º°o]|inc|al|dr|dra|sr|sra|p|pp|cf|ex)\."
    texto = re.sub(abrev, lambda m: m.group(0)[:-1], texto, flags=re.I)
    frases = [f for f in re.split(r"[.!?]+\s", texto) if f.strip()]
    palavras = re.findall(r"[\wÀ-ÿ]+", texto)
    n_f, n_p = len(frases), len(palavras)
    n_s = sum(silabas(p) for p in palavras)
    maior = max(frases, key=lambda f: len(f.split()))
    return {
        "flesch_pt": round(248.835 - 1.015 * n_p / n_f - 84.6 * n_s / n_p, 1),
        "palavras_por_frase": round(n_p / n_f, 1),
        "frase_mais_longa": (len(maior.split()), " ".join(maior.split()[:8]) + "…"),
    }
```

## 5. Critério CorPop para leitor leigo

O CorPop (Pasqualini, 2018) é um corpus de referência do português popular escrito, montado com textos efetivamente lidos por brasileiros de letramento médio. Serve de régua de vocabulário: se a palavra não aparece no tipo de texto que esse leitor lê no dia a dia, ela precisa ser substituída ou explicada.

A lista do corpus não acompanha esta skill. Aplicar o critério por pergunta: essa palavra apareceria num jornal popular, numa bula, numa conta de luz ou num contrato de consumo? Se não, substituir pela palavra comum de mesmo alcance ou explicar na primeira ocorrência (técnicas da SKILL.md, "Termos técnicos").

Lembrete de contexto: na pesquisa Inaf 2018, só 12% dos brasileiros foram classificados como proficientes, isto é, capazes de ler e compreender plenamente um texto cotidiano. Ao escrever para o cidadão, o leitor médio está longe do leitor ideal.

## 6. Base normativa da linguagem simples no Brasil

| Norma | O que estabelece | Alcance para esta skill |
|---|---|---|
| Lei nº 15.263, de 14/11/2025 | Política Nacional de Linguagem Simples para a administração pública direta e indireta de todos os Poderes e entes, na comunicação com a população; o art. 5º lista técnicas (entre elas, evitar substantivo no lugar de verbo e usar linguagem acessível à pessoa com deficiência); o art. 8º remete a cada Poder as diretrizes complementares | Obrigatória para o TCE-ES e a ECP na comunicação com o cidadão; parâmetro de boa prática nas peças internas e judiciais |
| Lei nº 13.460/2017 (usuário de serviço público), art. 5º, XIV | Linguagem simples e compreensível, sem siglas, jargões e estrangeirismos, no atendimento ao usuário | Ofícios e respostas ao cidadão |
| Lei nº 12.527/2011 (LAI), art. 5º | Informação franqueada de forma clara e em linguagem de fácil compreensão | Respostas a pedidos de informação |
| Lei nº 13.146/2015 (LBI) | Acessibilidade na comunicação | Equivalentes textuais de recursos visuais; nada só por cor |
| LC nº 95/1998, art. 11 | Redação normativa com clareza, precisão e ordem lógica | Minutas de atos normativos |
| Recomendação CNJ nº 144, de 25/08/2023, e Pacto Nacional do Judiciário pela Linguagem Simples (CNJ, 2023) | Uso de linguagem simples nas comunicações e atos do Judiciário; formação continuada; Selo Linguagem Simples | Argumento de legitimidade para síntese, títulos informativos e quadros em petições |
| Resolução CNJ nº 347/2020, art. 32, parágrafo único | Recomenda recursos de visual law para tornar documentos mais claros e acessíveis | Idem; conferir a redação vigente antes de citar em peça |
| ISO 24495-1:2023 | Princípios e diretrizes internacionais de linguagem simples (relevância, localização, compreensão, uso) | Referência técnica de método |
| ABNT NBR ISO 24495-1:2024 | Versão brasileira da norma ISO de linguagem simples | Referência técnica de método, citável em documento nacional |
| Lei nº 14.129/2021 (Governo Digital) | Prevê linguagem clara e compreensível na prestação digital de serviços públicos | Páginas, formulários e serviços digitais; conferir o dispositivo antes de citar em peça |
| Lei nº 13.709/2018 (LGPD) | Exige informação clara ao titular sobre o tratamento de seus dados | Avisos de privacidade e termos; conferir o dispositivo antes de citar em peça |
| Resolução CNJ nº 376/2021 | Flexão de gênero para nomear profissão e demais designações na comunicação do Judiciário | Boa prática fora do Judiciário; ver `references/linguagem-inclusiva.md` |

## 7. Fontes

Instituto Paulo Montenegro, & Ação Educativa. (2018). *Indicador de Alfabetismo Funcional (Inaf) Brasil 2018: resultados preliminares*.

International Organization for Standardization. (2023). *Plain language — Part 1: Governing principles and guidelines* (ISO 24495-1:2023).

Martins, T. B. F., Ghiraldelo, C. M., Nunes, M. G. V., & Oliveira, O. N., Jr. (1996). *Readability formulas applied to textbooks in Brazilian Portuguese* (Notas do ICMC-USP, Série Computação, n. 28). Instituto de Ciências Matemáticas e de Computação, Universidade de São Paulo.

Pasqualini, B. F. (2018). *CorPop: um corpus de referência do português popular escrito do Brasil* [Tese de doutorado, Universidade Federal do Rio Grande do Sul].

Lei nº 15.263, de 14 de novembro de 2025. Institui a Política Nacional de Linguagem Simples. *Diário Oficial da União*, 17 nov. 2025.

Conselho Nacional de Justiça. (2023). *Recomendação nº 144, de 25 de agosto de 2023*.

Roedel, P. (2024). *Manual de linguagem simples: como planejar, desenvolver e testar textos que funcionam*. Câmara dos Deputados, Edições Câmara.

Superior Tribunal de Justiça. *Manual de padronização de textos do STJ*, Parte 2 (Redação de atos administrativos) e Apêndice E.

## 8. Planejamento, inspeção e testes com leitores

Fonte: Roedel (2024). Aplicar em texto ao cidadão, material de curso e informação crítica (edital, formulário, convocação, orientação de serviço). Em petição e despacho interno, basta a inspeção.

### 8.1 Antes de reescrever: o problema é de linguagem?

Definir o público por grau de letramento, conhecimento do assunto, objetivo de uso e contexto de leitura (celular, impresso, em busca de algo ou recebendo sem pedir). Se o público for misto, atender o principal; se a informação for crítica para o mais frágil, atender esse.

Entender não basta: o leitor precisa conseguir usar a informação. Perguntar a que dúvidas o texto responde e o que falta para o leitor agir (passo a passo, legenda, significado de um "sim" ou "não", a quem recorrer).

Às vezes o problema não é de linguagem, e reescrever não resolve: processo interno redundante, dado desorganizado, jornada do usuário mal planejada. Nesse caso, dizer isso ao usuário em vez de maquiar o texto.

Fronteiras: Leitura Fácil é técnica de acessibilidade para pessoas com dificuldade de compreensão (frases em estrofes, sem metáfora, sem subjuntivo) e não se aplica indistintamente; linguagem simples não é linguagem informal nem linguagem neutra.

### 8.2 Marcas da linguagem burocrática (para o diagnóstico)

- parágrafo de abertura que adia o assunto ("nariz de cera");
- destaque a quem faz, e não ao que é feito;
- base legal na frente do conteúdo;
- processo interno apresentado como se fosse resultado;
- verbos substantivados em sequência;
- jargão e termo técnico sem explicação;
- sigla de unidade interna em texto para fora;
- maiúscula em substantivo comum e em plural.

### 8.3 Inspeção

Conferência do texto contra as diretrizes, com lista de verificação, apontando item e gravidade. De preferência por duas pessoas, cada uma por conta própria. As diretrizes não são camisa de força: o resultado aponta onde olhar, não manda alterar tudo. A inspeção não substitui o olhar do público; quando não houver como testar com leitores, ela é obrigatória.

### 8.4 Testes com leitores

Regras comuns:

- 3 a 5 pessoas com o perfil do público-alvo, uma de cada vez, 10 a 30 minutos cada (cinco participantes revelam cerca de 85% dos problemas; Nielsen e Landauer, 1993);
- excluir quem já conhece o assunto: servidores do órgão, pessoas próximas deles, formados em Direito, salvo se forem o público;
- corrigir só o que se repetiu em mais de um leitor; problema de um só pode ser peculiaridade dele, e corrigi-lo pode piorar o texto para os outros;
- depois de corrigir, nova rodada com pessoas diferentes;
- nunca perguntar "você entendeu?": a pessoa se sente testada e responde que sim.

| Teste | Como fazer | Leitura do resultado |
|---|---|---|
| Perguntas | Listar perguntas sobre as informações centrais (nada de decorar nome ou horário). O leitor lê uma vez, em silêncio, e responde uma a uma | Reescrever o que mais de um leitor não soube responder |
| Grifo | O leitor lê uma vez e grifa tudo o que não entendeu, palavra ou frase. Conversar sobre cada grifo e anotar a dificuldade | Reescrever o que mais de um grifou. Todo leitor grifa algo; grifo isolado não é problema |
| Cloze | Trocar uma palavra a cada cinco por lacuna do mesmo tamanho (sem contar os artigos). O leitor completa. Vale só a palavra exata | Média de acertos abaixo de 45%: reescrever. Acima de 60%: satisfatório. Palavra errada por dois ou mais leitores: avaliar se o termo é difícil ou se a frase está complexa |
| Usabilidade (texto com navegação, formulário, várias telas) | Dar tarefa ampla, sem pistas e sem citar o nome do serviço ("descubra se o projeto X foi aprovado"). Observar sem intervir | Rótulos pouco intuitivos, texto longo, ordem ruim, texto difícil de escanear |

O que a skill entrega neste modo: o roteiro do teste (perguntas, versão com lacunas, tarefas) e a ficha de registro. A skill não inventa resultado de teste.

### 8.5 Sobre as fórmulas de leiturabilidade

Servem para diagnóstico inicial e para comparar antes e depois; não servem sozinhas, porque não leem as palavras escolhidas. Manter as faixas da seção 3 (Martins et al., 1996). Tabelas que tratam "60 a 70" como alvo de linguagem simples, ou que usam o Flesch-Kincaid em escala de 0 a 100, vêm do inglês sem ajuste para o português e não são adotadas aqui.

