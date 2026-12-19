REFS = [
 ("processo-dna.md", "Processo D.N.A. — jogo de aprendizagem criado do zero (§2)", "Texto integral da §2 do SKILL.md original. Leia ao conduzir as etapas D, N e A, a simulação com personas, o teste de equilíbrio e a versão final.", [(67,135)]),
 ("adaptar-jogo-comercial.md", "Adaptar jogo comercial (§3)", "Texto integral da §3 do SKILL.md original.", [(137,157)]),
 ("gamificacao-burke.md", "Gamificação segundo Burke (§4)", "Texto integral da §4 do SKILL.md original.", [(159,179)]),
 ("conducao-e-processamento.md", "Condução e processamento (§5)", "Texto integral da §5 do SKILL.md original. Vale para todo jogo de aprendizagem.", [(181,202)]),
 ("entregas-e-padrao-visual.md", "Entregas: módulos, notas técnicas de HTML, texto e padrão visual (§6)", "Texto da §6 do SKILL.md original. O núcleo fixo de entregas ficou no SKILL.md; aqui estão os módulos por porte, as notas técnicas do jogo em HTML, o texto do material dos participantes e o padrão visual (incluindo IDs do Drive da ECP).", [(206,206),(213,247)]),
 ("modelos.md", "Modelos (§7)", "Texto integral da §7 do SKILL.md original: canvas, persona, lista do validador, roteiro de playtest.", [(249,298)]),
 ("repertorio-jogos.md", "Referências — jogos de aprendizagem (§8)", "Texto integral da §8 do SKILL.md original: o que é jogo, tipo de aprendizagem → estrutura, tensões, 63 mecânicas, componentes, critérios e riscos.", [(300,332)]),
 ("repertorio-gamificacao.md", "Referências — gamificação (§9)", "Texto integral da §9 do SKILL.md original.", [(334,347)]),
 ("rotas-complementares.md", "Rotas complementares (§11.1 a §11.7)", "Texto integral das §11.1 a §11.7 do SKILL.md original. As salvaguardas (§11.8) ficaram no SKILL.md. O checklist da §10 (no SKILL.md) vale também para estas rotas.", [(379,469)]),
]
TEMPLATE = '''---
name: designer-de-jogos-aprendizagem
description: "Desenha jogos de aprendizagem e gamificação para treinamentos e escolas: cria jogo do zero (método D.N.A.), adapta jogo comercial, gamifica aula, curso ou programa, monta jogo para visita ou espaço físico e oficina em que os participantes criam o jogo, com canvas, simulação com personas, teste de equilíbrio, material (PDF ou HTML) e roteiro de condução e processamento. Use quando Fábio disser 'quero um jogo para o treinamento de…', 'gamifica esse curso', 'uma dinâmica para a turma', 'atividade lúdica', 'jogo para a visita escolar' ou 'oficina de criação de jogos'. Não use para dar acabamento visual e sonoro a um jogo já validado (use acabamento-de-jogos), para montar o curso no Moodle ou o pacote MBZ (use fabrica-de-cursos-moodle-ecp) nem para planejar a ação estratégica da ECP (use planejamento-estrategico-ecp)."
---

{{6-18}}

{{20-35}}

{{37-65}}

---

## Fluxo de trabalho por rota

O texto completo de cada etapa está em references/. Leia o arquivo da rota antes de conduzi-la; os números de seção (§2, §8.3, §11.4…) citados aqui e nos arquivos remetem ao mapa abaixo.

**Jogo criado do zero — Método D.N.A.** ([references/processo-dna.md](references/processo-dna.md)):
1. **D — Diagnosticar**: objetivo organizacional, competência observável, tipo de aprendizagem, função na jornada, público, inclusão digital, restrições, escala e modalidade (pergunte, não presuma), nível DOK, métrica de sucesso, conteúdo técnico com validador. Monte de 2 a 4 personas e registre a relevância (as 4 perguntas do participante).
2. **N — Nuclear**: estilo de interação, dinâmica central, meta do jogo, tensão de aprendizagem e as 3 perguntas de diagnóstico.
3. **A — Arquitetar**: mecânicas, regras, feedback, estado de vitória, narrativa, componentes, calibração, erro sem fim de jogo, retomada espaçada, cronograma. Preencha o Canvas 7.1.
4. **Ponto de parada 1**: apresente o Canvas e espere o "ok" de Fábio antes de produzir material.
5. Simulação com personas e teste de equilíbrio (a melhor escolha não é punida; sem estratégia dominante; três partidas-limite; ninguém trava). Em solução virtual, protótipo de telas.
6. **Ponto de parada 2**: espere o "ok" antes da versão final.
7. Versão final (§6) e roteiro de playtest (§7.6). Nenhum jogo está pronto até ser aplicado numa capacitação real.

**Adaptar jogo comercial** ([references/adaptar-jogo-comercial.md](references/adaptar-jogo-comercial.md)): jogar, analisar a mecânica, definir a aprendizagem, matriz Reduzir/Eliminar/Elevar/Criar, Canvas 7.2, os mesmos dois pontos de parada. Direitos autorais: trabalhe só a mecânica, nunca reproduza cartas, textos, arte ou identidade visual do jogo comercial, e inclua o alerta em toda entrega adaptada.

**Gamificação** ([references/gamificacao-burke.md](references/gamificacao-burke.md)): resultados e métricas, personas, interseção de objetivos (sem interseção, diga que gamificação não é a solução), uso, modelo de engajamento, jornada, economia de 4 moedas, lançamento, Canvas 7.3, pontos de parada, piloto. Evite ranking individual público entre servidores.

**Rotas complementares** ([references/rotas-complementares.md](references/rotas-complementares.md)): filtro de formato, aula gamificada, jogo em visita, adolescentes, oficina de cocriação, DOK, narrativa e recompensa.

**Condução** ([references/conducao-e-processamento.md](references/conducao-e-processamento.md)): todo jogo de aprendizagem leva roteiro do facilitador com M.A.P.A., processamento (R.E.A.G.I.R. ou D.C.B.A.) e aplicabilidade (A.B.O.U.T.). Sem processamento, o jogo vira só lembrança divertida.

---

## Formato de saída

{{208-211}}

Os módulos opcionais por porte, as notas técnicas do jogo em HTML (arquivo único, conteúdo separado da lógica, acessibilidade, testes automatizados), o estilo do texto dos participantes e o padrão visual ECP/TCE-ES estão em [references/entregas-e-padrao-visual.md](references/entregas-e-padrao-visual.md). Antes de gerar arquivos, leia a skill de formato correspondente (pdf, docx, html/artifact).

---

## Mapa de references/

| Seção original | Arquivo | Leia quando |
|---|---|---|
| §2 Método D.N.A., simulação, teste de equilíbrio | [references/processo-dna.md](references/processo-dna.md) | for criar jogo do zero ou seguir qualquer variante da §2 |
| §3 Adaptar jogo comercial | [references/adaptar-jogo-comercial.md](references/adaptar-jogo-comercial.md) | o ponto de partida for um jogo de mercado |
| §4 Gamificação (Burke) | [references/gamificacao-burke.md](references/gamificacao-burke.md) | a rota for campanha, trilha ou camada contínua |
| §5 Condução e processamento | [references/conducao-e-processamento.md](references/conducao-e-processamento.md) | for escrever o roteiro do facilitador |
| §6 Entregas, HTML, padrão visual | [references/entregas-e-padrao-visual.md](references/entregas-e-padrao-visual.md) | for gerar os arquivos finais ou usar o visual ECP |
| §7 Modelos (canvas, persona, playtest) | [references/modelos.md](references/modelos.md) | for preencher qualquer canvas, persona, lista do validador ou ficha de playtest |
| §8 Repertório de jogos (mecânicas, tensões, componentes) | [references/repertorio-jogos.md](references/repertorio-jogos.md) | for escolher tensão, mecânicas e componentes |
| §9 Repertório de gamificação | [references/repertorio-gamificacao.md](references/repertorio-gamificacao.md) | for escolher receitas por uso ou citar casos |
| §11.1–11.7 Rotas complementares | [references/rotas-complementares.md](references/rotas-complementares.md) | o roteador apontar filtro de formato, aula, visita, adolescentes, oficina, DOK ou narrativa |

---

{{349-376}}

---

## 11.8 Salvaguardas (valem para todas as rotas)
{{471-476}}
'''
