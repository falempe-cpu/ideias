# Desafios H5P e objetos interativos em HTML e SCORM (§5 e §5-A)

Texto integral das §5 e §5-A do SKILL.md original. Leia ao gerar pacotes H5P e ao preparar, conferir ou instalar jogo, simulação ou aula interativa em HTML ou SCORM.

## 5. Desafios H5P

Use o H5P nativo (atividade `h5pactivity`). O plugin `hvp` não tem bibliotecas no AVA.

Tipos já aceitos e versões: `H5P.DragText` 1.10, `H5P.MarkTheWords` 1.11, `H5P.SingleChoiceSet` 1.11, `H5P.SortParagraphs` 0.11. Outros tipos precisam de teste antes.

Um pacote `.h5p` só com conteúdo é um zip com dois arquivos:

- `h5p.json`: `title`, `language` "pt-BR", `mainLibrary`, `embedTypes` ["iframe"], `license` "U", `defaultLanguage` "pt-br" e `preloadedDependencies` só com a biblioteca principal e sua versão.
- `content/content.json`: o conteúdo e os textos de interface em português.

Cuidados: em MarkTheWords, marque palavras isoladas com asteriscos e deixe a tarefa sem ambiguidade (diga quantas são). Em SingleChoiceSet, a primeira resposta é a correta. Em DragText, cada linha é uma frase e as lacunas ficam entre asteriscos.

## 5-A. Jogos e objetos interativos: HTML e SCORM

Use esta seção para jogo, simulação ou aula interativa em um único arquivo HTML, criado aqui ou trazido pronto pelo usuário.

### Sempre ofereça o formato

Antes de gerar ou instalar, pergunte ao usuário qual saída ele quer. Mostre as três opções com o que cada uma ganha e perde:

| Opção | Ganha | Perde |
|---|---|---|
| HTML, como recurso "Arquivo" | Funciona hoje no AVA. | Não retoma de onde parou. A conclusão registra quem abriu, e não quem terminou. |
| Pacote SCORM 1.2 | Retomada e conclusão real. | Só instala quando o "Pacote SCORM" estiver ativado no AVA. |
| Os dois | O HTML entra já e o zip fica pronto para a troca. | Nada. O mesmo arquivo serve aos dois. |

Enquanto o SCORM estiver desativado, recomende "os dois". A decisão é do usuário.

### Regras do arquivo HTML

- Autossuficiente: fontes, imagens e sons embutidos. Nenhuma chamada a site externo.
- Sem tela de gabarito ou de conferência acessível por endereço (por exemplo `#validador`). Retire antes de publicar.
- Nada emitido pelo objeto se chama "certificado". Use "lembrança" e avise que não substitui o certificado da ECP.
- Sem SCORM, avise na abertura a duração e que o objeto deve ser feito de uma vez.
- Exemplos e personagens sempre fictícios.

### Adaptador SCORM 1.2

O adaptador fica dentro do próprio HTML. Assim o mesmo arquivo roda com e sem SCORM.

- Procure `window.API` na própria janela, subindo por `parent` (até 12 níveis) e depois em `opener`. Se não achar, o objeto roda como página comum.
- Chame `LMSInitialize`. Se o status ainda não for `completed` nem `passed`, grave `cmi.core.lesson_status` = `incomplete`.
- A cada passo, grave o ponto de parada em `cmi.suspend_data` (JSON com número de versão), `cmi.core.lesson_location` e `cmi.core.exit` = `suspend`, e chame `LMSCommit`. O SCORM 1.2 aceita 4.096 caracteres: mantenha o estado abaixo de 4.000 e meça o tamanho no teste.
- Ao abrir, tente retomar. Valide o que leu; se estiver inválido, comece do zero.
- Ao terminar, grave `completed`, limpe o `suspend_data` e chame `LMSCommit`. Nunca rebaixe um status já concluído.
- Em `pagehide` e `beforeunload`, grave `cmi.core.session_time` (HH:MM:SS) e chame `LMSFinish`, uma única vez.
- Não envie nota, salvo decisão no G1. Nota de objeto mexe no livro de notas e na nota do certificado; se houver, o peso é 0.
- Envolva toda chamada em `try/catch`: falha do ambiente não pode travar o objeto.

### Pacote SCORM

O pacote é um zip com `imsmanifest.xml` e `index.html` na raiz. Manifesto mínimo:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="ecp.tcees.NOME" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="org1">
    <organization identifier="org1">
      <title>TÍTULO</title>
      <item identifier="item1" identifierref="res1" isvisible="true"><title>TÍTULO</title></item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res1" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
    </resource>
  </resources>
</manifest>
```

### Conferência antes de entregar

Rode um robô em navegador sem tela, com uma `window.API` simulada, que jogue do início ao fim. Só entregue se tudo passar:

- sintaxe do JavaScript válida e nenhum erro durante a partida;
- nenhuma requisição externa;
- status `incomplete` no início e `completed` no fim;
- tamanho máximo do `suspend_data` abaixo de 4.000;
- `LMSFinish` chamado ao fechar;
- o objeto também chega ao fim sem a API;
- os downloads funcionam;
- o zip abre, o manifesto é bem formado e está na raiz, e o `index.html` do zip é o mesmo que foi testado.

Diga com clareza que o SCORM do teste é simulado e que o comportamento real só aparece no AVA.

### Instalação no AVA

O usuário envia o arquivo. Você pode abrir e preencher o formulário, mas cada "Salvar" precisa de autorização. Teste primeiro em um curso oculto.

- **HTML:** recurso "Arquivo"; Exibir = "Em uma janela pop-up", 1280 x 800 (ou "Abrir"); conclusão = "Ver a atividade". O AVA entrega o HTML como página, e o script roda. Provado em 1º/12/2026 com o jogo "Sem Surpresas", no curso 2023.
- **SCORM:** "Pacote SCORM"; Mostrar = "Nova janela", largura e altura 100; tentativas ilimitadas; conclusão só com o status "Completo"; sem "Receber uma nota"; peso 0 no livro de notas. Esta instalação ainda não foi testada no AVA.
- **Antes de instalar SCORM,** confirme que "Pacote SCORM" aparece no seletor "Adicionar uma atividade ou recurso". Não confie no formulário: ele abre pelo endereço direto mesmo com o módulo desativado, e a gravação falha com "ID do módulo do curso inválido".
- Se a conclusão do objeto for requisito de certificado e só houver HTML, ponha uma atividade curta depois dele ou espere o SCORM.
- No MBZ, o objeto em HTML pode entrar como recurso "Arquivo" e o SCORM como atividade própria. Nenhum dos dois foi testado em restauração: peça um backup-modelo que contenha a atividade e avise.
