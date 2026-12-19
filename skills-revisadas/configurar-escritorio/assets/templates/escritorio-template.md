---
# ============================================================
# escritorio.md — Perfil do escritório (família Dr. Cláudio)
# Gravado em: ~/.claude/plugins/config/dr-claudio/escritorio.md (Claude Code)
# ou como perfil-escritorio-dr-claudio.md no Google Drive / arquivos do Projeto (claude.ai)
# Preenchido pela skill configurar-escritorio.
# Campos entre {{ }} são substituídos pelas respostas do advogado.
# Campos não coletados (modo express) entram em `campos_pendentes`.
# ============================================================
nome: "{{nome_escritorio}}"
socios:
  - {nome: "{{socio_1_nome}}", oab: "{{socio_1_oab}}"}   # repetir por sócio
sede: "{{cidade_sede}}"
seccional: "{{seccional}}"                                 # ex: OAB/SP
versao_perfil: "{{versao}}"                                # 0.1 | 0.1-express | ...
data_criacao: "{{AAAA-MM-DD}}"
data_atualizacao: "{{AAAA-MM-DD}}"
modo: "{{completo|express|atualizacao}}"
campos_pendentes: []                                       # lista de chaves não preenchidas
---

# {{nome_escritorio}}

## 1. Identidade

- **Nome em peça:** {{nome_escritorio}}
- **Sócios responsáveis:** {{lista de sócios com OAB}}
- **Cidade-sede:** {{cidade_sede}}
- **Seccional principal:** {{seccional}}

## 2. Áreas de atuação

- **Primárias:** {{areas_primarias — onde o escritório resolve a maior parte dos casos}}
- **Secundárias:** {{areas_secundarias — atuação eventual}}
- **Vedadas (não atende):** {{areas_vedadas — usadas pelo briefing-cliente pra triagem e declinatória}}

## 3. Posicionamento

{{posicionamento declarado do escritório — 1 a 3 frases operacionais.
Ex: "Defesa empresarial preventiva em matéria trabalhista."
Nunca em formato de slogan — atributo útil às skills, não marketing.}}

## 4. Hierarquia de valor

{{combinação escolhida, em ordem de prioridade — ex: Técnico • Sênior • Boutique.
Opções: técnico/sênior · acessível/transparente · agressivo/litigante ·
conciliador/negociador · especialista/boutique · generalista/full-service.}}

## 5. Voz editorial

- **Voz escolhida:** {{formal-técnica clássica | formal moderna | acessível-direta | mista}}
- **Regras derivadas:** {{ex: conectivos diretos; latim 1-2 por peça só quando agrega;
  trigramas quase ausentes; frases curtas + longas variadas.}}
- **Amostra de referência:** {{trecho de peça real colado pelo advogado, anonimizado —
  ou "não fornecida (voz calibrada pelas escolhas acima)".}}

## 6. Padrões editoriais

- **Cabeçalho/endereçamento:** {{modelo preferido — ex: padrão CPC neutro; padrão TRT-2}}
- **Estrutura de "Dos Fatos":** {{numerada cronológica | narrativa contínua | mista}}
- **Política de pedidos:** {{principal + subsidiário quando aplicável | só principal | varia por caso}}
- **Citação jurisprudencial:** {{ementa completa | trecho + referência | só referência}}
- **Trigramas tradicionais:** {{usa: [...] / evita: [...] / raros}}
- **Latim:** {{quanto e quando — ex: máximo 2 por peça, só com ganho de precisão}}

## 7. Padrões operacionais

- **Juízos preferidos:** {{varas/comarcas de prática frequente + calendário forense aplicável}}
- **Tabela de honorários da seccional:** {{referência — ex: OAB/SP 2026 | não cadastrada}}
- **Padrão de assinatura:** {{ex: nome + OAB/UF + endereço do escritório}}

## 8. Pedidos e cláusulas padrão

- **Sempre incluir:** {{lista de pedidos padrão — ex: honorários de sucumbência; correção e juros; produção de todas as provas}}
- **Requerimentos finais padrão:** {{lista — ex: intimação exclusiva em nome de X; gratuidade quando cabível}}
- **Honorários padrão:** {{percentual/valor — ex: 20% sobre a condenação}}
- **Expressões preferidas:** {{lista ou "nenhuma"}}
- **Nunca usar nas peças:** {{lista ou "nada declarado"}}

## 9. Qualidade e revisão

- **Erros a vigiar (pontos críticos do revisor):** {{lista}}
- **Nível do revisor-senior:** {{exigente | conservador}}   <!-- padrão: exigente -->
- **Formatação:** {{fonte, espaçamento, cabeçalho — ou "padrão"}}
- **Equipe que usa o Dr. Cláudio:** {{sozinho | pequena | média}}

## 10. Repositórios do escritório

- **Jurisprudência e teses — fonte principal:** {{Google Drive | pasta local/servidor | trazer na conversa | não definido}}
- **Localização:** {{nome da pasta no Drive / caminho / "pedir acesso na hora" / "anexar na conversa"}}
- **Fontes secundárias:** {{lista ou "nenhuma"}}
- **Modelos de petição:** {{fonte e localização, ou "não tem"}}

## 11. Metadados

- **Versão do perfil:** {{versao}}
- **Última atualização:** {{AAAA-MM-DD}}
- **Atualizado por:** {{quem respondeu a entrevista}}
- **Pendências:** {{lista de campos_pendentes em linguagem humana, ou "nenhuma"}}

> Pra atualizar qualquer campo, rode `/dr-claudio:setup` (modo atualização) —
> ou edite este arquivo diretamente: todas as skills releem a cada invocação.
