# Memorial Visual dos Fatos

Deck em PDF juntado como documento à petição, contendo **apenas os fatos** do caso em organização visual, com cada dado rastreável à sua fonte nos autos. Objetivo: o julgador entender o caso em até 90 segundos de leitura. O foco é elucidar, não impressionar.

## Quando produzir

Oferece-se ganho real quando o caso tiver: cronologia extensa (muitos eventos cuja ordem decide), múltiplos contratos ou valores em disputa, prova documental volumosa que o juiz precisaria cruzar de memória. Em peça simples, com meia dúzia de fatos e dois documentos, o memorial é peso morto: não produzir.

Só produzir quando o usuário pedir ou aceitar a oferta. O memorial acompanha a petição; nunca a substitui.

## Regra de ouro: fatos, não tese

O memorial é dos **fatos**. Argumentação jurídica fica na peça. Misturar os dois enfraquece os dois e expõe o anexo à impugnação como peça argumentativa disfarçada.

Permitido no memorial: fatos, datas, valores, partes, documentos, cronologia, o pedido (reproduzido, não argumentado).
Vedado: qualificação jurídica dos fatos, adjetivos ("abusivo", "flagrante"), tese, doutrina, jurisprudência, apelo emocional.

Tom: técnico, sóbrio, impessoal. Os fatos falam sozinhos.

## Rastreabilidade (inegociável)

- Todo dado, data ou valor tem a fonte no rodapé do slide ou junto ao item: (Doc. 9, fl. 14), (Petição, item 12), (fls. 45).
- Usar exclusivamente o que consta dos autos e dos documentos fornecidos. Nada se preenche por suposição.
- O que faltar, marcar: `[NÃO CONSTA DAS FONTES]` — e listar ao final para o usuário decidir se junta documento ou remove o slide.
- Fatos alegados e fatos comprovados por documento não se misturam: rotular o status, como na peça.

## Estrutura padrão do deck

| # | Slide | Conteúdo | Visual |
|---|---|---|---|
| 1 | Capa | "MEMORIAL VISUAL DOS FATOS", número do processo, partes, data | Fundo neutro, logotipo |
| 2 | Síntese | 3 bullets: o quê / quando / pedido | Texto |
| 3 | Partes | Nome, papel no processo, relação jurídica | Tabela |
| 4 | Linha do tempo | Data, fato, fonte | Tabela ou linha gráfica |
| 5 | Núcleo do conflito | O desacordo em 3 a 5 etapas | Fluxo em caixas |
| 6+ | Temáticos (conforme o caso) | Ver abaixo | Tabela ou gráfico |
| penúltimo | Pedido | Síntese do que se requer, sem argumentar | Texto ou tabela |
| final | Referências | Lista numerada dos documentos citados | Lista |

Slides temáticos típicos:

- valores em disputa → tabela comparativa ou gráfico de barras;
- descumprimento contratual → tabela cláusula × conduta;
- dano → antes e depois, em números;
- prova → matriz fato alegado × documento que o comprova.

## Regras visuais

- Hierarquia de preferência: **tabela > gráfico simples > linha do tempo > fluxo em caixas > texto**. Gráfico simples significa barras, linhas ou pizza com no máximo 4 fatias.
- Um slide, uma ideia. Se pedir "e também", é outro slide.
- Sem texto corrido: bullets de até 12 palavras, números em destaque.
- Título de slide: até 8 palavras, afirmativo, específico ("Seis descontos entre março e agosto de 2024", não "Cronologia").
- Zero decoração: nenhum ícone genérico, ilustração, emoji, foto de banco de imagem, gradiente, sombra ou 3D.
- Contraste alto, margem generosa; legível impresso em preto e branco.
- Identidade do escritório: tipografia do padrão (Segoe UI para títulos, Sitka Text quando houver frase corrida), uma única cor de destaque, só em títulos, números de destaque e filetes, conforme a política de cor de `references/tipografia.md` (cor do escritório, ou #1F3A5F enquanto não definida), logotipo na capa e no slide final, nome no rodapé dos demais.

## Checagens antes de juntar

1. **Fontes batem?** Conferir cada referência (Doc. X, fl. Y) contra o documento real; uma referência trocada compromete o anexo inteiro.
2. **Lacunas.** Tudo que ficou `[NÃO CONSTA DAS FONTES]` volta ao usuário: juntar documento ou cortar o slide.
3. **Contradições entre documentos.** Se datas ou valores divergirem entre documentos dos autos, não escolher uma versão: relatar ao usuário antes de fechar o memorial. Descobrir a contradição agora é ganho estratégico; escondê-la no visual é risco.
4. Checklist da SKILL.md (preservação, grau de certeza, preto e branco) vale integralmente.

## Juntada na petição

Referir o anexo expressamente no corpo da peça, com fraseologia que o blinde de impugnação. Modelo:

> Para facilitar a compreensão da cronologia dos fatos, junta-se **Memorial Visual dos Fatos** (doc. [n.]), contendo síntese objetiva dos documentos já colacionados aos autos, sem elemento decorativo ou apelativo e sem introdução de fato novo: apenas organização visual de informações que já constam do processo.

Os dois pontos que a frase precisa deixar claros: não é peça publicitária; não introduz fato novo.

## Produção e entrega

- Exportar **sempre em PDF**. Nunca juntar arquivo editável.
- A montagem dos slides pode usar a skill `construtor-de-apresentacoes` ou ferramenta externa do usuário; as regras de conteúdo, rastreabilidade e preservação deste arquivo prevalecem sobre qualquer padrão estético do pipeline de apresentações.
- A entrega termina com a Nota de revisão da SKILL.md, acrescida de três listas: (a) slides sugeridos e não produzidos por falta de fonte; (b) contradições encontradas entre documentos; (c) fatos fortes que mereceriam destaque adicional, a critério do usuário.
