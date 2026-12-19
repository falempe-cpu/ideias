---
name: "acervo"
description: "Salva no Google Drive de Fábio, na estrutura PARA (0.INDICE, 1.IN, 2.PROJETOS, 3.AREAS, 4.RECURSOS), os arquivos produzidos na conversa, com ficha no índice; também busca documentos salvos, arquiva projetos, varre a caixa 1.IN e resgata itens do legado. Acione só a pedido: \"/acervo\", \"salva no acervo\", \"manda pro acervo\", \"busca no acervo X\", \"arquiva o projeto X\", \"varre a IN\", \"resgata X do legado\". Não use para gravar arquivo local no repositório nem para a pasta meu-marketing-juridico do curso de marketing (rito-pico), e não salve nada no Drive sem o pedido."
---

# Acervo

Repositório único dos documentos do Fábio no Google Drive, organizado pelo método PARA. Serve para que um documento produzido numa conversa possa ser usado como contexto em outra, seja no chat, nos projetos, no Code web, no Cowork ou no Code local. O índice (0.INDICE) cobre todos os arquivos: os que o Claude gera e os que o Fábio salva à mão.

## Quando usar

Só quando o Fábio pedir. Nunca acione por conta própria.

- **Salvar:** `/acervo`, "salva no acervo", "manda pro acervo".
- **Buscar:** "busca no acervo X", "traz do acervo X", `/acervo buscar X`.
- **Arquivar:** "arquiva o projeto X", `/acervo arquivar X`.
- **Varrer a 1.IN:** "varre a IN", "organiza a caixa de entrada", `/acervo varrer`.
- **Resgatar do legado:** "resgata X do legado", "traz X do arquivo antigo", `/acervo resgatar X`.

Se o pedido não deixar claro qual modo usar, pergunte em uma linha.

## Estrutura no Drive (IDs fixos)

| Pasta | Função | ID |
|---|---|---|
| 0.INDICE | Fichas de todos os arquivos | `1nthT44b43aM0Cm4mg9vorz8vllILBo28` |
| 1.IN | Entrada e indecisos | `1zK_HuKjT-dF7VUojEnqxC0viDkRbvxp1` |
| 2.PROJETOS | Trabalho com fim previsto, por mundo | `1df2CunsQ3WLxgMlwSkTPJllRgrG5uaRg` |
| 3.AREAS | Responsabilidades permanentes, por mundo | `1OTMNdQu_ZFSGa_8z857OmAREolk11VH-` |
| 4.RECURSOS | Material de consulta, por tema | `1zkxqfMWi9uCTIr-4TqHd26tJ5jComUbp` |
| 5.ARQUIVO | Projetos encerrados (antigo 4.DEPOSITO, mesmo ID) | `1UtZKu5Cy7K8XBI3CmJsH8Qnei9x6kroP` |
| 5.ARQUIVO/_legado | Material antigo não triado | `1YPT5rTmtTnLgLECLo1QM2tSywLG9T0T8` |

### Mundos

Quatro mundos, com subpasta própria em 2.PROJETOS e em 3.AREAS:

| Mundo | Em 2.PROJETOS | Em 3.AREAS |
|---|---|---|
| ECP | `1Im1J382nTwyAXOSIpG9U_b_qnov5WO1b` | `100mdg89WSVSuULZ2Di5jFb92Rrve2b2m` |
| Advocacia | `10vjFdLx6lOn_FZgmDSW1MkG0zexSD2oc` | `1-c5f_Y5swB9m9WAM7kgWdqjWimgFyy-7` |
| FAMILIA (família e pessoal) | `1iRZnUcOD7QufCYkOc3Y2p90riKwwRCHo` | `100Hcn69XK7BnVsTjvrF7d3FV1zyoQp7X` |
| Conteudo e Livros | `1Oy9cJ6bAjGuM6uVMcP9xyp0pcKL3EZAO` | `1V-c_QYu3rJ774LBhEu3o2cEtWlQSC3cw` |

Regras de desempate entre mundos:

- Processos em que o Fábio é parte (Caixa, Sicredi, sobrepartilha, condomínio) ficam em **Advocacia**.
- Livros e conteúdo autoral ficam em **Conteudo e Livros**.
- Formação própria (mestrado, pós) fica em **FAMILIA**.
- Material de estudo de um projeto ativo fica dentro do próprio projeto e vai com ele para o Arquivo.

Projetos ativos no momento desta versão (ponto de partida; sempre liste o Drive):

- ECP: Sistema ECP `1SaYGmf5kPrJkL20TtLlHqCtWd3sQ3rQG`.
- Advocacia: Caixa cartão `10Xq2Gf8nHrY2BA9VL0MzdRf12ZpQFxIi`; Sicredi execução `1trEZFAM81QHAfu0vlf9dcQtnyKh0yiG2`; Sicredi cheque especial `1Ub1AzXwal-Dfa_Kt6GM9GUjdwZUZMDdF`; Sobrepartilha `1JV22rtzUGcfwI-Rg2oIuI1UjPwBaMpYg`.
- Conteudo e Livros: Livro Competência é Lei `1g3CDxpoTWinJV_wB9X_M7PmvOck_GieG`.
- FAMILIA: Acadêmico (mestrado FGV + pós PUC-RS) `1hr0DDXHeOfttGiF1kKMdGTEgC8cmnICI`.

Temas de 4.RECURSOS: Modelos `1E2U3up56ivac18PzeBrUmnC-vMilcZsB`. Novos temas nascem quando chega o primeiro material de consulta sem projeto nem área; ofereça criar e só crie depois do sim.

Projetos e áreas mudam com o tempo. Em todo salvamento, liste as subpastas atuais do mundo escolhido (`search_files` com `parentId = '<id>' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`) e use o que existir no Drive.

### Pastas que nunca se movem

Ficam na raiz, fora do PARA, porque alimentam sistemas ou skills:

- Sistema Contrato de Eventos ECP `1ENZpAJhrseLlTKnY4eBhJBsBS3mS_Pil`
- Sistema Contrato de Hospedagem `1Gugqgdk79AQeTGgmnk7DSyARcVP2kPzj`
- BASE DE CONHECIMENTO `1CazSgnIWujdSCZLsRMEGT8FF-JiAmFfW`
- CLAUDE `1JRhImArPZvQkH0vcPzPx1RvgfIG9KfGz`

Nunca mova, renomeie ou arquive essas pastas nem o que está dentro delas.

## Ferramentas

Use o conector do Google Drive (`create_file`, `search_files`, `read_file_content`, `download_file_content`, `get_file_metadata`, `update_file`). Se as ferramentas estiverem adiadas, carregue-as numa única chamada de ToolSearch. Se o conector não estiver disponível, diga isso em uma linha. No Code local com o Google Drive para desktop sincronizado, a leitura pode ser feita direto pela pasta sincronizada. A gravação, de preferência, continua pelo conector.

O conector não cria atalhos do Drive. Quando a regra pedir um atalho, diga ao Fábio onde criá-lo (botão direito › Organizar › Adicionar atalho).

## Regras que valem para todos os modos

1. **Nunca sobrescrever nem apagar.** O conector não edita o conteúdo de arquivos existentes. Cada nova versão é um arquivo novo, com a data no nome. Nada vai para a lixeira.
2. **Nunca converter para Google Docs.** Todo upload leva `disableConversionToGoogleType: true`. Arquivos .md convertidos viram atalhos que o Code local não consegue ler.
3. **Mover só com confirmação.** Nos modos arquivar, varrer e resgatar, mostre o que será movido e mova só depois do sim.
4. **Um arquivo, um lugar.** Se um arquivo serve a duas pastas, o original fica numa só e a outra recebe um atalho. Registre as duas ligações nas palavras-chave da ficha.
5. **A ficha guarda IDs, não caminhos.** O ID de um arquivo no Drive não muda quando ele é movido. Para saber onde o arquivo está hoje, consulte `get_file_metadata`.

## Ficha (formato único)

Grave em `0.INDICE` o arquivo `ficha_<nome do original sem extensão>.md`, sem conversão, com este conteúdo:

```
---
tipo: laudo
assunto: caixa-cartao
data: 2026-11-04
mundo: ECP | Advocacia | FAMILIA | Conteudo e Livros | -
destino: projeto | area | recurso | arquivo
pasta_id: <ID da pasta onde o original está>
pasta_nome: Caixa cartao
original_id: <ID do original>
original_nome: laudo_caixa-cartao_2026-11-04.docx
md_id: <ID da cópia .md, ou vazio se não houver>
fonte: claude | manual
origem: <título da conversa ou do projeto do Claude; para arquivo manual, "varredura" ou "legado">
palavras_chave: [laudo, perícia, cartão, Caixa, 5026365-35.2026.4.02.5001]
---

Resumo: <2 ou 3 linhas sobre o que é o documento e para que serve.>
```

As palavras-chave são o que torna a busca útil. Inclua números de processo, de protocolo e de despacho, partes, órgãos e o tipo do documento por extenso. Antes de criar uma ficha, procure em 0.INDICE uma ficha com o mesmo `original_id`; se existir, não crie outra.

## Nomes

Padrão para o que o Claude gera: `tipo_assunto_AAAA-MM-DD.ext`, em minúsculas, sem acentos, com hífen dentro de cada parte.

- Exemplos: `laudo_caixa-cartao_2026-11-04.docx`, `despacho_estimativa-segafi_2026-10-29.docx`.
- Tipos comuns: despacho, peticao, laudo, parecer, contrato, relatorio, os, planilha, apresentacao, apostila, artigo, carrossel, pagina, roteiro, modelo.
- Se já existir arquivo com o mesmo nome no mesmo dia, acrescente a hora: `_14h32`.
- A cópia em .md recebe o mesmo nome com extensão `.md`.
- Arquivos que o Fábio salvou à mão mantêm o nome original.

## Modo 1 — Salvar

### 1. Inventariar o que foi gerado

Liste o que esta conversa produziu:

- **Arquivos entregues:** tudo o que foi enviado ao Fábio (.docx, .pdf, .xlsx, .pptx, .md, .html, imagens, código), localizado no diretório de trabalho.
- **Artefatos publicados nesta conversa:** documentos do tipo Docs são exportados para .docx (o original) e .md (a cópia). Páginas HTML são salvas como .html. Para outros tipos, exporte no formato que o tipo oferecer.

Não salve textos que ficaram só no chat. Não salve arquivos que o Fábio anexou: eles já são dele.

Mostre a lista em uma linha por item e pergunte se salva todos ou só alguns. Se houver um único item, pule esta pergunta.

### 2. Deduzir o destino e confirmar

Pelo assunto da conversa (e pelo projeto do Claude, se houver), deduza o mundo e o destino:

- Trabalho com fim previsto → `2.PROJETOS/<mundo>/<projeto>`.
- Responsabilidade permanente → `3.AREAS/<mundo>/<área>`.
- Material de consulta sem projeto nem área → `4.RECURSOS/<tema>`. Um modelo reutilizável vai para Modelos.

Confirme numa linha, com opções para tocar quando possível. Exemplo: "Salvo em 2.PROJETOS/Advocacia/Caixa cartão?"

Se não for possível saber o destino, **pergunte de forma aberta**, sem sugerir. Se o projeto, a área ou o tema for novo, ofereça criar a subpasta no mundo certo. Só crie depois do sim.

### 3. Gravar

Para cada item:

1. **Original:** `create_file` com `base64Content`, o `contentMimeType` correto, `parentId` da pasta de destino e `disableConversionToGoogleType: true`.
2. **Cópia .md:** converta no ambiente de trabalho. Para .docx, use pandoc ou markitdown. Para .pdf, use pdftotext. Para .xlsx, gere uma tabela markdown por aba. Para .html, extraia o texto. Se o original já for .md, a cópia é o próprio arquivo. Grave com `textContent`, `contentMimeType: text/markdown`, mesma pasta e `disableConversionToGoogleType: true`.
3. **Ficha:** no formato acima, com `fonte: claude`.

Se o upload de um arquivo grande falhar, informe qual falhou e siga com os demais. Não diga que salvou o que não salvou.

### 4. Fechar

Responda em poucas linhas: o que foi salvo, onde e com que nome. Se algum item salvo for peça jurídica (petição, contestação, recurso, parecer, contrato, laudo), ofereça numa linha: "Quer catalogar esta peça como modelo na base-conhecimento do Dr. Cláudio?" Se ele aceitar, acione a skill base-conhecimento.

## Modo 2 — Buscar

Objetivo: trazer para o chat atual a cópia .md de um documento salvo, para usar como contexto.

1. Transforme o pedido em termos de busca. "laudo da caixa cartão" vira `laudo`, `caixa`, `cartao`.
2. Procure nas fichas: `search_files` com `parentId = '1nthT44b43aM0Cm4mg9vorz8vllILBo28'` e cláusulas `fullText contains '<termo>'`, combinadas com `and`. Se não achar nada, relaxe para `or`.
3. Se ainda não achar, procure em `5.ARQUIVO/_legado` pelo título e pelo texto. Se achar lá, diga que o item está no legado e ofereça resgatá-lo (Modo 5).
4. Se encontrar várias versões do mesmo `tipo_assunto`, use **a mais recente** sem perguntar e mencione numa linha que existem versões anteriores.
5. Se encontrar documentos diferentes que atendem ao pedido, liste até 5 (tipo, assunto, data, uma linha de resumo) e pergunte qual trazer.
6. Leia a ficha, pegue o `md_id` e traga o conteúdo com `read_file_content` (ou `download_file_content`). Se a ficha não tiver `md_id`, leia o original. No Code local com sincronização, pode ler direto da pasta.
7. Traga **só a cópia .md** quando houver. O original fica no Drive. Dê o link do original só se o Fábio pedir.

Se nada for encontrado, diga isso e pergunte por outro termo. Não invente conteúdo.

## Modo 3 — Arquivar

1. Encontre o projeto pelo nome nas subpastas de mundo de 2.PROJETOS.
2. Confirme: "Mover 2.PROJETOS/<mundo>/<projeto> para 5.ARQUIVO?"
3. Depois do sim, use `update_file` com `fileId` da pasta e `parentId: 1UtZKu5Cy7K8XBI3CmJsH8Qnei9x6kroP`.
4. As fichas não precisam mudar: elas guardam IDs, e a busca continua encontrando os arquivos.
5. Confirme em uma linha.

Só projetos são arquivados. Se o pedido for para arquivar uma área, avise que, no PARA, áreas não terminam, e pergunte se a intenção é mesmo essa.

## Modo 4 — Varrer a 1.IN

1. Liste o conteúdo de 1.IN (arquivos e pastas, `trashed = false`).
2. Para cada item, leia o suficiente (título, metadados e, se preciso, o início do conteúdo) para propor mundo e destino pelas regras do Modo 1. Se não der para decidir, proponha manter em 1.IN.
3. Mostre uma tabela: item, destino proposto, motivo em poucas palavras. Pergunte o que aprovar: tudo, alguns ou ajustes.
4. Depois do sim, mova os aprovados com `update_file` e crie a ficha de cada um, com `fonte: manual` e `origem: varredura`. Crie a cópia .md só quando o texto puder ser extraído; caso contrário, deixe `md_id` vazio.
5. Feche dizendo quantos itens foram para cada lugar e quantos ficaram em 1.IN.

## Modo 5 — Resgatar do legado

Regra "tocou, moveu": item do legado que voltou a ser usado sai do legado e vai para o lugar certo, já com ficha.

1. Encontre o item em `5.ARQUIVO/_legado` (`1YPT5rTmtTnLgLECLo1QM2tSywLG9T0T8`) pelo nome ou pelo texto, inclusive em subpastas.
2. Proponha mundo e destino pelas regras do Modo 1 e confirme numa linha.
3. Depois do sim, mova com `update_file`, crie a ficha (`fonte: manual`, `origem: legado`) e, se houver texto extraível, a cópia .md.
4. Se o item for uma pasta, ofereça fichar também os arquivos de dentro.
5. Confirme em uma linha.

## Não fazer

- Não salvar, mover ou varrer sem o Fábio pedir.
- Não sobrescrever, apagar ou mandar para a lixeira nenhum arquivo.
- Não converter para formato Google.
- Não mover as pastas da lista "nunca se movem".
- Não salvar anexos do próprio Fábio nem textos que ficaram só no chat.
- Não narrar cada chamada de ferramenta: entregue o resultado.