REFS = [
 ("duas-lentes.md", "Sem peça contrária: as duas lentes (§4)", "Texto integral da §4 do SKILL.md original. Leia no cenário \"usuário autor, sem peça contrária\" (Passo 4) e sempre que montar a defesa presumida.", [(159,174)]),
 ("momentos-processuais.md", "Momentos processuais: quadro-resumo (§5)", "Tabela integral da §5 do SKILL.md original. O detalhe de cada momento está em `roteiro-por-momento.md`.", [(175,187)]),
 ("inputs-e-orquestracao.md", "Inputs esperados e orquestração com outras skills (§7 e §9)", "Texto integral das §7 e §9 do SKILL.md original. Leia na triagem (Passo 2), quando receber material de outra skill ou antes de oferecer/chamar outra skill.", [(220,231),(246,266)]),
 ("erros-e-lacunas.md", "Tratamento de erros e lacunas (§10)", "Tabela integral da §10 do SKILL.md original, com as mensagens ao advogado. Leia quando faltar peça, documento, inicial, quando o fato decisivo estiver só na conversa, quando o advogado discordar ou pedir para julgar a favor dele.", [(267,281)]),
 ("exemplos.md", "Exemplos (§11)", "Texto integral da §11 do SKILL.md original. Leia para calibrar o tom e o formato da decisão e da devolutiva.", [(282,307)]),
]
TEMPLATE = '''---
name: juiz
description: >
  Simula o julgamento imparcial de um caso cível: lê as peças do autor e do
  réu e os documentos fornecidos e decide conforme a lei e os fatos dos autos
  (relatório, pontos controvertidos, ônus da prova, fundamentação, dispositivo
  pedido por pedido, calibragem), seguido de devolutiva ao advogado. Sem peça
  contrária, julga em duas lentes (sem defesa × melhor defesa presumida).
  Cobre admissibilidade, tutela, saneamento, sentença, monitória, embargos e
  recurso. Use só com comando de julgamento: "chama o juiz", "passa pelo
  juiz", "julga essa peça", "julga o caso", "simula a sentença", "como o juiz
  decidiria", "veredito", "/juiz". Não use por menção solta a juiz ("o juiz
  despachou"); para revisar forma, técnica, ética OAB ou cara de IA antes do
  protocolo use revisor-senior; para auditar o raciocínio de uma tese isolada,
  metacognitivo; para redigir a peça, construir-peticao; para buscar
  jurisprudência, pesquisa-juridica. Na dúvida, não acione.
{{17-32}}

{{34-158}}

## 4. Sem peça contrária: as duas lentes

Revelia literal presume verdadeiros os fatos, e um juiz que pare aí julga quase tudo procedente. Por isso, sem peça contrária, julgue duas vezes: **Lente A** (o que cai mesmo sem defesa: art. 345, presunção só de fatos, matérias de ofício, quantum, JEC) e **Lente B** (a melhor defesa que um adversário competente apresentaria, não um espantalho). Saída: dois dispositivos lado a lado e a lista dos pedidos que mudam entre A e B. Critérios completos em [references/duas-lentes.md](references/duas-lentes.md).

## 5. Momentos processuais

Detecte e confirme o momento: admissibilidade da inicial, tutela provisória, saneamento, sentença, monitória/execução/embargos ou recurso. Quadro com a pergunta que o juiz responde e a forma da decisão em [references/momentos-processuais.md](references/momentos-processuais.md); critérios, dispositivos e estrutura de cada um em `references/roteiro-por-momento.md` (leia a seção pertinente).

{{188-219}}

{{232-245}}

{{308-318}}

## Recursos bundled

| Arquivo | Leia quando |
|---|---|
| `references/roteiro-por-momento.md` | sempre, na seção do momento detectado: critérios e estrutura por momento e por rito |
| `references/materias-de-oficio.md` | sempre: o que se conhece de ofício, com o alerta de contratos bancários |
| `references/checklist-imparcialidade.md` | antes do dispositivo (Passo 7): travas contra viés e teste da inversão |
| [references/duas-lentes.md](references/duas-lentes.md) | não houver peça contrária |
| [references/momentos-processuais.md](references/momentos-processuais.md) | for detectar ou confirmar o momento processual |
| [references/inputs-e-orquestracao.md](references/inputs-e-orquestracao.md) | na triagem, ao receber material de outra skill ou ao oferecer outra skill |
| [references/erros-e-lacunas.md](references/erros-e-lacunas.md) | faltar peça ou documento, o fato decisivo estiver só na conversa ou o advogado insistir |
| [references/exemplos.md](references/exemplos.md) | precisar calibrar tom e formato |

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos de `references/` são apoios. Se algum faltar na instalação, não trate a ausência como erro nem recuse a tarefa: prossiga com o que está neste SKILL.md e avise em uma linha ("Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."). Skill chamada na orquestração que esteja ausente vira verificação pendente, e o julgamento segue.
'''
