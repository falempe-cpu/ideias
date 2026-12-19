---
name: "peticao-administrativa"
description: "Redige petição ou requerimento administrativo dirigido ao Presidente do TCE-ES, em modo institucional (como Secretário da ECP) ou pessoal (como servidor), com análise interna de viabilidade em FIRAC e texto em CRARC, abertura direta e pedido claro. Use quando Fábio disser \"faz um requerimento ao Presidente\", \"pede a indenização das férias-prêmio\", \"preciso solicitar X à Presidência\", \"redige o pedido da ECP para a Presidência\". Não use para responder ou encaminhar algo que chegou à ECP (despacho-administrativo), para parecer com cenários (redigir-parecer), peça judicial (construir-peticao) ou peça de licitação (assistente-juridico-licitacoes)."
---

# Petição administrativa ao Presidente do TCE-ES

## O que esta skill faz e o que não faz

Faz: pensar e escrever o pedido que sobe à Presidência do TCE-ES. Quem pede toma a iniciativa e
precisa convencer quem decide. A skill analisa o caso em FIRAC (para saber se o pedido se
sustenta) e escreve com a lógica do CRARC (para que seja deferido), com abertura direta.

Não faz:

| Situação | Skill correta |
|---|---|
| Responder, instruir ou encaminhar algo que chegou à ECP | `despacho-administrativo` |
| Opinar sobre questão jurídica, com cenários | `redigir-parecer` |
| Peça judicial | `construir-peticao` |
| Camada visual (quadros, destaques) | `visual-law`, só por comando |

Se o pedido institucional depender de análise jurídica longa, a análise vira parecer ou nota
técnica e a petição a anexa, citando a conclusão em uma frase.

## Dois modos

Identificar o modo antes de qualquer outra coisa. Se não estiver claro, perguntar.

| | Modo institucional | Modo pessoal |
|---|---|---|
| Quem pede | Secretário da ECP, em nome da unidade | Fábio Vargas Souza, servidor, em nome próprio |
| Natureza | Proposta de interesse do Tribunal | Requerimento de direito ou interesse individual |
| Forma visível | Síntese e títulos informativos (CRARC aparente) | Forma forense tradicional: DOS FATOS, DOS FUNDAMENTOS, DOS PEDIDOS (CRARC por dentro) |
| Relevância | Ganho para o Tribunal; vínculo com planejamento estratégico, plano de capacitação e orçamento; custo de não decidir | Direito previsto em norma; requisitos cumpridos; legalidade, isonomia e vedação ao enriquecimento sem causa, quando couber |
| Verbos | propõe-se, solicita-se autorização, submete-se | requer, requer-se o deferimento |
| Identificação | Unidade, cargo de Secretário | Nome completo, cargo efetivo, matrícula, lotação |
| Tom | Gestor que traz solução pronta | Sóbrio, impessoal, técnico |

Regras do modo pessoal:

- Não usar o cargo de Secretário, o papel timbrado ou a estrutura da ECP como argumento ou forma.
  O requerente é servidor como qualquer outro.
- Não tramitar o próprio pedido pela unidade que ele chefia. Indicar o protocolo e a unidade de
  pessoal competente [confirmar unidade].
- Sem apelo emocional, sem menção a tempo de casa como mérito. O que sustenta o pedido é norma,
  fato comprovado e precedente.
- Tratar o texto em terceira pessoa ("o Requerente"), de forma uniforme.

## Antes de escrever: cinco perguntas

1. **O que se pede, em uma frase?** Se não couber em uma frase, há mais de um pedido.
2. **O Presidente tem competência para decidir isso?** Com base em qual norma? Se a competência
   for de outra autoridade ou do Plenário, dizer e ajustar o endereçamento.
3. **Qual é a relevância?** Institucional: ganho e custo de não decidir. Pessoal: qual direito,
   de qual norma, com quais requisitos cumpridos.
4. **Quais objeções a Presidência, a assessoria jurídica ou a área financeira fariam?** Listar as
   três mais prováveis.
5. **Qual é o mínimo aceitável?** Define o pedido subsidiário.

Dado essencial ausente não se inventa. Marcar entre colchetes: `[norma]`, `[período aquisitivo]`,
`[valor]`, `[matrícula]`, `[confirmar]`. Normas, julgados e decisões anteriores do Tribunal vêm do
usuário ou são conferidos em fonte primária antes de entrar no texto. Nunca citar dispositivo,
súmula, tema ou julgado de memória. Julgado copiado de petição de terceiro também é conferido.

## Fluxo de trabalho

Briefing → Análise de viabilidade → Mapa → Redação → Checklist. Em pedido simples, briefing e
análise acontecem em uma só troca. O mapa é sempre mostrado antes da redação quando houver mais
de um fundamento ou pedido subsidiário.

### 1. Briefing

Coletar: modo, pedido, fatos com datas, documentos disponíveis, norma que o usuário entende
aplicável, decisões anteriores sobre casos iguais (da casa e de outros órgãos), urgência ou prazo.

### 2. Análise de viabilidade (FIRAC, interna)

- **Fatos:** só os comprováveis; cada um ligado a um documento.
- **Questão:** o que a Presidência precisa decidir.
- **Regra:** norma de fundo, norma de competência, precedentes.
- **Análise:** os requisitos da norma estão todos cumpridos? Onde está o ponto fraco?
- **Conclusão:** viabilidade alta, média ou baixa, com o motivo.

Entregar ao usuário, antes de redigir: viabilidade, ponto mais fraco, objeções prováveis, o que
falta de prova. Se o pedido for fraco, dizer. Não enfeitar pedido sem base; propor o caminho
alternativo (pedido menor, consulta prévia, juntada de documento, outra via).

### 3. Mapa

```text
PETIÇÃO: [modo] | [pedido em uma frase]
DESTINATÁRIO: Presidente do TCE-ES (competência: [norma])

Abertura: [quem pede, o que pede, fundamento principal]
Fatos: [só os que serão usados, cada um com documento]
Nexo decisivo: [o fato que faz a norma incidir, e a prova dele]
Fundamento 1 (o mais forte): [norma → caso → consequência]
Fundamento 2: [...]
Precedentes: [da casa] [de outros órgãos] [tribunais superiores]
Objeções e respostas: [objeção 1 → resposta] [objeção 2 → resposta]
Pedidos: a) principal  b) subsidiário  c) providências
Documentos: [lista]
```

### 4. Redação

A lógica é a mesma nos dois modos: Contexto, Relevância, Argumento, Refutação, Conclusão. O que
muda é a forma visível.

**Modo institucional (CRARC aparente)**

| Bloco | O que entra | O que não entra |
|---|---|---|
| Endereçamento e identificação | "Excelentíssimo Senhor Conselheiro Presidente do Tribunal de Contas do Estado do Espírito Santo"; unidade e cargo | Qualificação excessiva |
| Síntese | O pedido, a razão principal, o custo e a fonte, em até quatro frases | Histórico |
| Contexto | Fatos com data, valor e documento | Fato sem uso |
| Relevância | Ganho mensurável, vínculo com o plano, custo de não decidir | Elogio à gestão |
| Argumento | Um silogismo por fundamento, o mais forte primeiro | Transcrição longa |
| Refutação | Objeções previsíveis (custo, precedente, prioridade) respondidas com dado | Objeção fraca criada para ser derrubada |
| Conclusão e pedidos | Retomada da tese; pedidos em letras; providência seguinte | Argumento novo |

Acima de uma página, títulos informativos que antecipam a conclusão, nunca genéricos.

**Modo pessoal (forma tradicional, CRARC por dentro)**

A assessoria da Presidência espera a forma forense clássica, e é nela que pedidos desse tipo já
foram deferidos na casa. Manter os três títulos e distribuir o CRARC assim:

| Parte da peça | Etapa do CRARC | Conteúdo |
|---|---|---|
| Endereçamento e parágrafo de abertura | Síntese | Requerente (nome, cargo efetivo, matrícula), o que requer, fundamento principal. Um parágrafo |
| **I. DOS FATOS** | Contexto | Ingresso e aquisição do direito; quadro dos períodos; o nexo decisivo, provado período a período |
| **II. DOS FUNDAMENTOS** | Relevância + Argumento + Refutação | Subtópicos numerados: o direito e sua finalidade; a norma e o silogismo; precedentes; objeções enfrentadas |
| **III. DOS PEDIDOS** | Conclusão | Retomada em uma frase; pedidos numerados, principal e subsidiário; providência seguinte |
| Fecho | | "Termos em que pede deferimento." Local, data, nome, matrícula; rol de documentos |

Regras do modo pessoal, extraídas de petição deferida na casa e do que nela podia ser melhor:

- **O nexo decide.** Em pedido de indenização por direito não fruído, o que convence é provar que
  o gozo foi impedido pela Administração, não por escolha do servidor. Prova direta, por período:
  portaria que marcou e portaria que cancelou ou interrompeu, indeferimento, escala, designação.
  Lista de atribuições e comissões mostra carga de trabalho, mas é prova indireta; usar em uma
  frase, com os atos em anexo, nunca como lista longa no corpo.
- **Quadro dos períodos.** Tabela simples: período ou exercício, dias, situação, documento.
- **Cada pedido com fundamento próprio.** Se a peça pede coisas de natureza diferente (férias
  regulares, férias-prêmio, crédito de horas), cada uma tem seu subtópico nos Fundamentos, com a
  norma que a rege. Não estender por arrasto o fundamento de uma para a outra.
- **Precedentes em ordem de proximidade.** Primeiro a decisão da própria casa em caso igual
  (processo, data, o que deferiu), ligada à isonomia. Depois outros órgãos do Estado. Depois
  tribunais superiores.
- **Ementa em trecho.** Citar a tese em duas ou três linhas, com tribunal, classe, número,
  relator, órgão e data. Ementa inteira vai em anexo ou nota, não no corpo.
- **Refutação expressa.** Subtópico próprio nos Fundamentos, com a voz do requerente. Objeções
  típicas: servidor em atividade; ausência de lei expressa; prescrição ou decadência; limite
  legal de acumulação; disponibilidade orçamentária. Fórmula: "Poder-se-ia objetar que [...]. A
  objeção não procede porque [...]".
- **Base de cálculo no pedido.** Dizer sobre o que incide e de onde vem o critério, para que a
  unidade de pessoal calcule sem voltar a perguntar.

**Regras comuns aos dois modos**

- **Teste do uso:** fato que não reaparece nos fundamentos ou nos pedidos sai.
- **Pedido deferível como escrito:** o Presidente deve poder decidir com "Defiro, nos termos
  requeridos". Cada pedido tem objeto, alcance e, se houver, valor ou critério de cálculo.
- **Pedido subsidiário com intenção:** nunca mais gravoso que o principal. Fórmula:
  "Subsidiariamente, caso não acolhido o pedido anterior, requer-se [...]".
- **Providência seguinte:** indicar a unidade que executa depois do deferimento (cálculo,
  empenho, publicação), para que a decisão não volte para instrução.
- **Refutação honesta:** enfrentar a objeção real, inclusive a mais incômoda. Esconder o ponto
  fraco custa mais quando a assessoria o encontra.

## Tipos de pedido

Cada tipo muda a ênfase, não a lógica.

| Modo | Tipo | Ênfase | Objeções típicas |
|---|---|---|---|
| Institucional | Autorização de despesa ou contratação | Valor, fonte, vínculo com o plano | Custo, prioridade, disponibilidade |
| Institucional | Exceção a norma | Regra, requisito não atendido, por que é excepcional, por que não vira precedente | Precedente, isonomia |
| Institucional | Proposta de ato normativo | Problema atual, texto proposto em anexo, impacto | Necessidade, competência, impacto em outras unidades |
| Institucional | Pessoal e estrutura da unidade | Carga de trabalho medida, entrega que deixa de ocorrer | Limite de pessoal, pedidos iguais de outras unidades |
| Pessoal | Direito ou vantagem funcional (indenização, conversão em pecúnia, licença, averbação) | Norma, requisitos um a um, nexo provado, precedente da casa, critério de cálculo | Falta de previsão expressa, prescrição, requisito não comprovado, orçamento |
| Pessoal | Afastamento ou autorização | Compatibilidade com o serviço, substituição, prazo | Necessidade do serviço |
| Ambos | Reconsideração | O que a decisão anterior considerou, o fato ou fundamento novo | Preclusão, ausência de fato novo |

### Modelo: direito ou vantagem funcional (modo pessoal)

Exemplo de uso: indenização de férias-prêmio não fruídas. Todo colchete depende de dado do
usuário ou de conferência em fonte primária.

```text
EXCELENTÍSSIMO SENHOR CONSELHEIRO PRESIDENTE DO TRIBUNAL DE CONTAS DO ESTADO DO ESPÍRITO SANTO

[NOME COMPLETO], servidor efetivo desta Corte, ocupante do cargo de [cargo efetivo], matrícula
[n.], vem requerer a INDENIZAÇÃO DE FÉRIAS-PRÊMIO NÃO FRUÍDAS, com fundamento em [norma] e na
vedação ao enriquecimento sem causa, pelas razões que seguem.

I. DOS FATOS

O Requerente ingressou no Tribunal em [data] e adquiriu [n.] períodos de férias-prêmio, conforme
[registro funcional] (doc. 1):

| Período aquisitivo | Dias | Situação | Documento |
| [datas] | [n.] | não fruído | doc. [n.] |

Os períodos não foram fruídos por necessidade do serviço, e não por opção do Requerente. [Para
cada período: o ato que marcou o gozo e o ato que o cancelou, interrompeu ou indeferiu, com
número, data e publicação] (docs. [n.]).

II. DOS FUNDAMENTOS

1. O direito e sua previsão
[A norma que institui as férias-prêmio e seus requisitos; o Requerente cumpre cada um, conforme
doc. n.]

2. A indenização quando a Administração impede a fruição
[Silogismo: a norma ou o princípio assegura X; a Administração impediu o gozo, como provado em
I; logo, é devida a indenização. Tese dos tribunais superiores em trecho curto, conferida.]

3. O precedente desta Corte e a isonomia
[Processo n., decisão de (data), que deferiu pedido idêntico a servidor em atividade; o que
deferiu e com qual base de cálculo. Situação igual pede tratamento igual.]

4. Objeções possíveis
[Servidor em atividade; ausência de lei expressa; prescrição; orçamento. Uma resposta
fundamentada para cada objeção real.]

III. DOS PEDIDOS

Diante do exposto, requer:
1. a indenização de [n.] períodos de férias-prêmio, relativos a [períodos], calculada sobre
[base de cálculo], nos termos de [norma ou precedente];
2. subsidiariamente, [o mínimo aceitável, por exemplo a indenização de parte dos períodos ou o
reconhecimento do direito com pagamento em data certa];
3. o encaminhamento à [unidade de pessoal] para cálculo e à [unidade financeira] para
verificação de disponibilidade e pagamento.

Termos em que pede deferimento.

Vitória/ES, [data].

[NOME COMPLETO]
Matrícula [n.]

Documentos: 1. [...]; 2. [...].
```

### Modelo: síntese do modo institucional

```text
A Escola de Contas Públicas propõe [objeto], com custo estimado de R$ [valor], a ser atendido
por [fonte]. A medida [ganho mensurável] e está prevista em [objetivo do plano estratégico ou
do plano de capacitação]. Solicita-se autorização para [providência], com início em [data].
```

## Forma

- **Padrão TCE-ES:** Arial. Sem travessão: vírgula, dois-pontos ou parênteses. Registro formal e
  natural. No modo pessoal a forma é tradicional, mas a linguagem continua limpa: sem "com o
  devido respeito e acatamento", "resta cabalmente demonstrado", "reprise-se", caixa alta de
  ênfase no meio da frase.
- **Frases** de 15 a 25 palavras, ordem direta, uma ideia por parágrafo.
- **Extensão:** o necessário para provar o nexo e fundamentar cada pedido. Transcrição não conta
  como fundamento.
- **Datas e números:** deixar a conta feita. "Adquirido em 2016, há dez anos".
- **Documentos:** numerados e citados pela função ("a portaria que interrompeu as férias, doc. 4").
- **Negrito:** só no pedido, no valor e no prazo.
- **Contexto institucional** (unidades, siglas, normas recorrentes): Anexo B da
  `despacho-administrativo`. Itens ali marcados com [confirmar] continuam a confirmar.

## Formato de entrega

Texto no chat, com a lista de lacunas entre colchetes ao final. Oferecer .docx (ler a skill
`docx` antes). Se o usuário pedir, rodar `revisor-senior` ou `humanizador-portugues` (registro
formal) depois.

## Checklist antes de entregar

1. O modo está certo e a forma corresponde a ele (CRARC aparente ou forma tradicional)?
2. O Presidente é a autoridade competente, com a norma de competência citada ou marcada?
3. A abertura traz quem pede, o que pede e o fundamento principal?
4. Cada fato reaparece adiante e tem documento?
5. No modo pessoal: o nexo decisivo está provado período a período, com prova direta?
6. Cada pedido tem fundamento próprio, com norma, caso e consequência?
7. O precedente da casa, se existir, vem primeiro e está ligado à isonomia?
8. Julgados em trecho curto, conferidos em fonte primária?
9. As objeções reais foram enfrentadas em tópico próprio, inclusive a mais incômoda?
10. O pedido pode ser deferido como escrito? Há base de cálculo, subsidiário e providência seguinte?
11. Nada inventado: norma, precedente, data, valor, competência?
12. No modo pessoal: nenhum uso do cargo de Secretário, tramitação fora da ECP?
13. Sem travessão, sem juridiquês de aparência, lacunas listadas na entrega?

## Regra de ouro

A boa petição administrativa deixa a decisão pronta: o Presidente lê a primeira página, entende
o que se pede, por que cabe a ele decidir, por que deve deferir e o que acontece depois.