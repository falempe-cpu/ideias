REFS = [
 ("h5p-e-objetos-interativos.md", "Desafios H5P e objetos interativos em HTML e SCORM (§5 e §5-A)", "Texto integral das §5 e §5-A do SKILL.md original. Leia ao gerar pacotes H5P e ao preparar, conferir ou instalar jogo, simulação ou aula interativa em HTML ou SCORM.", [(89,187)]),
 ("gerador-mbz.md", "Gerador do MBZ (§6)", "Texto integral da §6 do SKILL.md original: insumos e kits, como trazer os textos para o disco, formato do arquivo, o que copiar do modelo e os detalhes que fazem a restauração funcionar.", [(188,241)]),
 ("restauracao-e-piloto.md", "Restauração, conferência no AVA e piloto (§8 e §9)", "Texto integral das §8 e §9 do SKILL.md original. Leia no portão G4.", [(258,282)]),
 ("fatos-do-ava.md", "Fatos do AVA e pontos em aberto (§10 e §11)", "Texto integral das §10 e §11 do SKILL.md original. Leia antes de afirmar qualquer coisa sobre o AVA, o catálogo do portal ou o SCORM, e antes de prometer prazo ao aluno.", [(283,314)]),
]
TEMPLATE = '''---
name: fabrica-de-cursos-moodle-ecp
description: "Cria cursos autoinstrucionais para o Moodle da ECP/TCE-ES (AVA): roteiro, conteúdo validado por portões, desafios H5P, questões, emblemas e o arquivo MBZ gerado por script para restauração; também prepara jogos e objetos interativos em HTML ou pacote SCORM para o AVA e confere o curso restaurado. Use quando Fábio disser 'monta um curso no AVA a partir desta apostila', 'gera o MBZ', 'cria as questões e os H5P do curso', 'põe esse jogo no Moodle' ou 'confere o curso restaurado'. Não use para desenhar a mecânica de um jogo ou gamificação (use designer-de-jogos-aprendizagem, e depois esta para instalar), nem para planejar a ação estratégica ou o plano anual da ECP (use planejamento-estrategico-ecp)."
---

{{6-88}}

## Fluxo técnico: o que ler em cada etapa

| Etapa | Leia | Conteúdo |
|---|---|---|
| G1 e G3, desafios H5P | [references/h5p-e-objetos-interativos.md](references/h5p-e-objetos-interativos.md) (§5) | tipos aceitos e versões, estrutura do pacote `.h5p`, cuidados por tipo |
| G1, jogo ou objeto interativo | [references/h5p-e-objetos-interativos.md](references/h5p-e-objetos-interativos.md) (§5-A) | pergunta de formato (HTML, SCORM ou os dois), regras do HTML, adaptador SCORM 1.2, manifesto, conferência por robô, instalação no AVA |
| G3, gerar o MBZ | [references/gerador-mbz.md](references/gerador-mbz.md) (§6) | backup-modelo, kits e scripts, leitura dos textos do Claude Docs, formato `.mbz`, o que copiar e o que gerar, detalhes de Livro, questões, notas, emblemas, restrições e campos do curso |
| G4, restauração e piloto | [references/restauracao-e-piloto.md](references/restauracao-e-piloto.md) (§8 e §9) | caminho de restauração que funciona, conferência, ajustes manuais, lançamento no catálogo, limites do piloto |
| Qualquer afirmação sobre o AVA | [references/fatos-do-ava.md](references/fatos-do-ava.md) (§10 e §11) | versão do Moodle, H5P instalados, papéis, categorias, coortes, como o catálogo lê o AVA, módulos desativados, pontos em aberto |

As remissões internas (seção 5-A, seção 10 etc.) apontam para esses arquivos.

{{242-257}}

{{315-317}}
'''
