# Fatos do AVA e pontos em aberto (§10 e §11)

Texto integral das §10 e §11 do SKILL.md original. Leia antes de afirmar qualquer coisa sobre o AVA, o catálogo do portal ou o SCORM, e antes de prometer prazo ao aluno.

## 10. Fatos do AVA (conferidos em 1º/12 e 06/12/2026)

- Moodle 4.5.16 (Build 20261112, versão 2024100716), tema Moove, português do Brasil, formato "Seções personalizadas". Limite de envio de 64 MB. Para saber se o AVA mudou desde o backup-modelo, compare a versão em `/report/status/index.php` com a do `moodle_backup.xml` do modelo.
- H5P instalados: DragText 1.10.50, MarkTheWords 1.11.24, SingleChoiceSet 1.11.89, SortParagraphs 0.11.9.
- Papéis próprios: Secretaria, Professor, Criador de cursos, Gestor. O usuário não é administrador do site.
- Categorias: os cursos novos ficam em uma subcategoria de "Cursos", que é o tema no catálogo. Ids conferidos: "Auditoria e Contabilidade" 111, "Desenvolvimento Pessoal e Profissional" 115, "Licitações e Compras públicas" 117. A categoria antiga "EAD - Ambiente de Produção" (id 30) não aparece como tema.
- Coortes disponíveis na autoinscrição: "Servidores do TCE-ES", "Todos usuários do TCE-ES", "Estagiários".
- **Como o Catálogo de Cursos do portal lê o AVA:**
  - entra no catálogo o curso que está em subcategoria de "Cursos", visível e com "Exibir no catálogo do portal" = Sim;
  - o filtro "Tema" são as subcategorias de "Cursos";
  - "Cursos Relacionados" são os outros cursos visíveis da mesma categoria. Não há campo para relacionar cursos de categorias diferentes;
  - o texto de abertura vem do campo "Descrição no catálogo de cursos";
  - "Conteúdo programático" vem do "Sumário do curso";
  - "Ministrado por" vem do campo "Instrutor";
  - "Inscreva-se" leva ao curso no AVA.
- Cursos feitos com esta skill: Trilha da Clareza = curso 2024 (categoria 115, publicado); Linguagem Simples nos Produtos de Fiscalização = curso 2025 (categoria 111).
- Disponíveis: Livro, Página, Questionário (todos os comportamentos de questão), H5P nativo, Enquete (questionnaire), Certificado Simples, emblemas. O recurso "Arquivo" aceita HTML com script e o entrega como página.
- Desativados: Pacote SCORM, feedback e BigBlueButton não aparecem no seletor de atividades. O SCORM foi testado em 1º/12/2026 e a gravação falhou.
- O papel Gestor não ativa atividades: as telas de plugins respondem "Acesso negado". Só o administrador do AVA ativa o SCORM (Administração do site > Plugins > Módulos de atividade > Gerenciar atividades).
- Modelo de certificado: A4 paisagem, com `{USERNAME}`, `{IDNUMBER}` (CPF), `{DATE}`, `{GRADE}` (percentual da nota do curso) e `{CERTIFICATECODE}`.

## 11. Pontos em aberto

- A restrição de dias aparece no AVA como "Dias desde o início". Não está confirmado se conta da inscrição ou da data de início do curso. Confirme com a equipe do Moodle antes de prometer um prazo ao aluno.
- A pontuação dos H5P no livro de notas não foi testada; por isso eles concluem ao visualizar e têm peso 0.
- Pedir à equipe do Moodle a permissão `moodle/question:managecategory` para o papel Gestor eliminaria os passos 1 e 2 da restauração.
- A ativação do "Pacote SCORM" depende de pedido à equipe do Moodle. Até lá, objetos interativos entram em HTML (seção 5-A). Antes de instalar um SCORM, confira de novo o seletor de atividades.
- A tentativa de criar um SCORM no curso 2023 gerou o número 20841 e falhou. Não se sabe se ficou registro órfão; a equipe do Moodle deve verificar.
- Não está confirmado se o catálogo mostra como link clicável um endereço escrito na "Descrição no catálogo". Confira na página do catálogo depois de publicar.
- O efeito do campo "Tipo" (público ou fechado) no catálogo não foi testado.
- Banner por tema: sem decisão. Os cursos usam a imagem padrão.
