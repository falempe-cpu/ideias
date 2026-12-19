# Restauração, conferência no AVA e piloto (§8 e §9)

Texto integral das §8 e §9 do SKILL.md original. Leia no portão G4.

## 8. Restauração e conferência no AVA

"Restaurar como novo curso" falha no AVA, porque só o papel Professor pode criar categorias de questões. O caminho que funciona:

1. Criar um curso vazio, oculto e fora do catálogo (com autorização), já na subcategoria de "Cursos" que corresponde ao tema: é a categoria que define o "Tema" e os "Cursos Relacionados" no catálogo. Campos obrigatórios do formulário: descrição no catálogo, tipo, localização e carga horária. Dê ao curso vazio um nome breve provisório; a restauração grava o definitivo.
2. Inscrever o usuário como Professor nesse curso (com autorização).
3. O usuário envia o `.mbz` e escolhe "Restaurar neste curso" e "Excluir o conteúdo deste curso e restaurar o backup".
4. Em Esquema: "Sobrescrever configuração do curso" = Sim e "Manter papéis e inscrições atuais" = Sim.
5. Na tela Revisar, confira os dois itens, o nome do curso e se todas as seções e atividades estão como Sim.

Depois da restauração, confira em modo de consulta: número de atividades por tipo, capítulos dos Livros, a resposta comentada de um exercício, um H5P carregando, número de questões de cada questionário, anexos baixando, texto das restrições, critérios dos emblemas e a configuração do livro de notas.

Ajustes manuais, cada um com autorização:

- **Livro de notas:** confirme a agregação Natural e os pesos (prova 100, demais 0, fixos). Trocar a agregação pela tela zera os pesos fixos; redefina-os e confira se o total do curso é igual à nota máxima da prova.
- **Emblemas:** chegam desabilitados. Habilite pela tela ("Habilitar acesso") ou, de uma vez, pelo serviço `core_badges_enable_badges`, com a lista dos ids. Depois, confira se todos aparecem como disponíveis. Depois da primeira emissão, os critérios ficam travados.
- **Inscrição:** pergunte quem pode se inscrever. Para restringir aos servidores, use a autoinscrição com "Apenas membros do coorte" (coortes na seção 10) e deixe o acesso de visitantes desabilitado. Dá para configurar no curso vazio, antes da restauração: com "Manter papéis e inscrições atuais" = Sim, a configuração fica. A restauração traz do modelo uma segunda autoinscrição, desabilitada: exclua-a, com autorização, para não confundir.
- **Lançamento:** tornar o curso visível e marcar "Exibir no catálogo do portal" = Sim. Depois, abra a página do curso no catálogo (`…/catalogo-de-cursos/curso/?id=<id do curso no AVA>`) e confira: tema, descrição, conteúdo programático, "Ministrado por", cursos relacionados e o botão "Inscreva-se". Se algo estiver errado, o conserto é no campo do AVA que alimenta aquele bloco (seção 10).

## 9. Piloto

O que só se vê com conta de aluno: conclusão dos H5P, explicação imediata nos testes, abertura da prova, nota e dados no certificado, leitura em voz alta e tempo real de cada etapa. A regra de dias atrasa o teste da prova; combine com o usuário como tratar isso no piloto. Registre cada problema com a evidência e a decisão, corrija e teste de novo.

Enquanto o curso está oculto, só entra quem tem papel de Professor ou Moderador. Com esses papéis, o progresso, as restrições e os emblemas não se comportam como para o aluno. Diga isso ao usuário antes do piloto. As saídas são: testar como Professor só o conteúdo e a navegação, e deixar a conferência de conclusão, prova, emblemas e certificado para uma conta de aluno, logo depois de o curso ficar visível e antes de divulgar. A escolha é do usuário.
