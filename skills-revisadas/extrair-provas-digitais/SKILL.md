---
name: extrair-provas-digitais
description: "Organiza e qualifica as provas digitais de um caso de consumo (prints, conversas de WhatsApp, e-mails, gravações telefônicas, áudios, comprovantes PIX): admissibilidade (Marco Civil, CPC arts. 369 e 411, Tema 237 STF sobre gravação), cadeia de custódia, autenticidade, necessidade de ata notarial, e produz dossiê probatório anexável e declaração de veracidade. Use quando o advogado disser \"o cliente mandou um monte de prints\", \"organiza as conversas de WhatsApp\", \"essa gravação da ligação vale?\", \"monta o dossiê de provas\". Não use para avaliar o conjunto probatório de causa fora do consumo ou documentos físicos (analisar-documentos) nem para cláusulas de contrato (analisar-contrato-consumo)."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/analisar-documentos
  precisa_perfil_escritorio: true
  gera_peca_publica: false
  manipula_dados_pessoais: true
  camadas_elicitation_usadas: [T0, T1, T2, T3, T4]
  bundled_resources:
    references: true
    assets: true
    scripts: false
  gera_texto_livre: true
---

# Extrair Provas Digitais (Consumidor)

> Consumidor é caso documental — e cada vez mais o documento é digital. Esta skill organiza prints, áudios, e-mails e mensagens num dossiê probatório com cadeia de custódia.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Cliente trouxe provas digitais soltas (fotos do celular, prints de WhatsApp).
- Necessidade de organizar pra anexar a inicial.
- Dúvida sobre admissibilidade de gravação telefônica.

**NÃO use quando:**
- Provas físicas (faturas em papel) — análise direta nas skills temáticas.
- Análise técnica de contrato → [[analisar-contrato-consumo]].

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + arquivos enviados.

### Passo 2 — Camada 1 (triagem)
- "Tipos de prova (print/WhatsApp/e-mail/áudio/vídeo/comprovante)?"
- "Total de itens?"

### Passo 3 — Camada 2 (estratégico)
- "Período (datas)?"
- "Partícipes (cliente + quem)?"
- "Há prova produzida só por cliente (ex: gravação) ou troca documentada?"

### Passo 4 — Camada 3 (tática) — Qualificação por tipo

#### 4.1. Prints / Screenshots
- **Admissibilidade**: CPC art. 369 — todos os meios legais.
- **Cadeia de custódia**: hash do arquivo + metadados (data criação no exif).
- **Risco**: alegação de adulteração — recomenda ata notarial pra peças críticas.
- **Best practice**: PDF do print + descrição em separado (data, contexto, URL).

#### 4.2. WhatsApp
- **Admissibilidade**: pacífica (CPC arts. 369 e 411 + jurisprudência consolidada).
- **Extração**: backup oficial WhatsApp (.html) é melhor que screenshots.
- **Ata notarial**: recomendada pra conversas extensas (pega tudo numa ata só + dá fé pública).
- **Cuidado**: vídeos/áudios da conversa devem ser baixados em separado.

#### 4.3. E-mail
- **Admissibilidade**: pacífica.
- **Best practice**: PDF do e-mail completo (cabeçalhos + assinatura DKIM se há) — não só print do corpo.
- **Headers** podem provar origem real (perícia futura se contestado).

#### 4.4. Gravação telefônica
- **Pelo próprio interlocutor**: ✅ lícita (Tema 237 STF) — "gravação ambiental por um dos interlocutores não viola privacidade".
- **Por terceiro sem consentimento**: ❌ ilícita (CF art. 5º, XII).
- **Cuidado**: gravação parcial pode descontextualizar — manter íntegra.
- **Best practice**: arquivo de áudio original + transcrição literal + indicação dos pontos relevantes (com timecode).

#### 4.5. Comprovante PIX / TED
- **Admissibilidade**: máxima (documento bancário oficial).
- **Best practice**: comprovante + extrato bancário com identificador da transação.

#### 4.6. Áudio / Vídeo
- **Best practice**: arquivo original + ata notarial se crítico.
- **Transcrição literal** anexa pra peças longas.

### Passo 5 — Camada 4 (riscos)
- 🚨 **Prova obtida ilicitamente** (gravação de terceiros sem consentimento) — inadmissível.
- ⚠️ **Print sem ata notarial** pra peça crítica — risco de impugnação pela parte contrária.
- ⚠️ **Áudio editado** — perícia ataca facilmente.
- ⚠️ **Print sem metadados** — risco de "criação posterior".
- ⚠️ **Conversa parcial WhatsApp** — risco de descontextualização (parte contrária pede íntegra).

### Passo 6 — Estrutura do dossiê

```
Dossiê probatório:
├── Índice numerado
├── Para cada prova:
│   ├── Doc. nº X — [tipo] — [data] — [partícipes]
│   ├── Descrição contextualizada (1 parágrafo)
│   ├── Arquivo (PDF/áudio/vídeo)
│   ├── Hash SHA-256 (se aplicável)
│   ├── Ata notarial (se aplicável)
│   └── Transcrição (se áudio)
└── Conclusão: provas comprovam fato Y do art. Z da inicial
```

### Passo 7 — Entrega
- Dossiê probatório indexado.
- Recomendações de ata notarial pra provas críticas.
- Lista de documentos complementares (extrato bancário, log do sistema).

### Passo 8 — Anti-IA pass interno
- "Cuida-se de relevantes elementos probatórios a corroborar a tese" → "Doc. 03: print do WhatsApp em 14/05/2026, 10:32, conversa cliente × atendente, confirma cancelamento."

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Arquivos | T0 | Sim |
| 2 | Tipos | T1 | Sim |
| 3 | Total itens | T1 | Sim |
| 4 | Período | T2 | Sim |
| 5 | Partícipes | T2 | Sim |
| 6 | Modo de obtenção | T2 | Sim |

## 4. Outputs

### Saída principal: Dossiê probatório

- **Formato:** markdown + arquivos organizados em pasta.
- **Estrutura:** índice + cada prova qualificada + recomendações.

**Critério:**
- [ ] Cada prova com contexto.
- [ ] Admissibilidade verificada.
- [ ] Cadeia de custódia documentada quando crítico.
- [ ] Ata notarial recomendada quando aplicável.
- [ ] Anti-IA pass aplicado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `arquivos_cliente` (do briefing).
- `analise_caso` (de [[analisar-contrato-consumo]], [[analisar-fatura-cobranca]]).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| `dr-claudio-core/analisar-documentos` | Sequential (cond.) | 4 | Pra OCR se imagem mal escaneada |

### 5.3 Skills que chamam esta

- [[acao-indenizatoria-consumo]] (wrapper — Passo 1 carrega dossiê).
- [[acao-obrigacao-fazer]] (idem).
- [[acao-juizado-especial]] (idem).
- Wrappers dos satélites bancário/saúde.
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Perfil ausente | Fallback |
| Gravação ilícita | 🚨 Recusa documentar como prova; sugere alternativas |
| Print sem contexto | Pede ao advogado descrição factual |
| Conversa parcial | Recomenda obter íntegra |
| Áudio com sinais de edição | Avisa risco probatório |

## 7. Exemplos reais

### Exemplo 1 — Dossiê probatório da Ana (telecom)

**Cenário:** Ana trouxe 18 prints de WhatsApp com atendente + e-mail confirmando cancelamento + 4 áudios do telemarketing cobrando.

**Saída final (trecho):**

```markdown
# Dossiê Probatório — Ana Souza × Operadora Y

## Índice
| Doc. | Tipo | Data | Conteúdo | Crítico? |
|------|------|------|----------|----------|
| 01 | Contrato adesão | 03/2023 | Contratação inicial | Não |
| 02 | E-mail | 15/06/2025 09:14 | Confirmação de cancelamento pela operadora | ✅ Sim |
| 03 | Backup WhatsApp .html | 15/06/2025 | Conversa solicitação cancelamento (8 mensagens) | ✅ Sim |
| 04 | Print WhatsApp confirmação | 15/06/2025 09:18 | Atendente confirma "cancelamento processado" | ✅ Sim |
| 05-08 | Áudios telemarketing | 18/07 a 22/10/2025 | Cobrança pós-cancelamento | ✅ Sim |
| 09-12 | Faturas pagas | Jul-Out/2025 | Comprovantes pagamento (Doc. 04 referido) | Sim |
| 13-16 | Faturas não-pagas | Nov-Fev/2026 | Cobrança recorrente | Sim |
| 17 | Print histórico app banco | 01/03/2026 | Confirma 4 débitos via cartão | Sim |
| 18 | Protocolo cancelamento | 15/06/2025 | Nº ABC-1234 | ✅ Sim |

## Análise Probatória

### Crítica probatória — peças centrais

**Doc. 02 — E-mail confirmação cancelamento**
- Cabeçalhos preservados (PDF do e-mail original — Doc. 02).
- Assinatura DKIM verificada (Anexo 02.1).
- Texto: "Solicitação atendida. Cancelamento efetivado em 15/06/2025."

**Doc. 03 — Conversa WhatsApp**
- Backup oficial em .html (preserva timestamps + mídia).
- **Recomenda-se ATA NOTARIAL** desta conversa antes do ajuizamento — risco de impugnação pela operadora.

**Docs. 05-08 — Áudios de cobrança**
- Áudio íntegro + transcrição literal:
  - Áudio 1 (18/07/2025, 14h22, 1m45s): "Sra. Ana, sua fatura está em atraso..." — Ana responde: "Cancelei. Tem o protocolo." — Atendente: "Não consta cancelamento no sistema."
  - Áudio 2-4 padrão similar.
- **Lícitos** — gravação por um dos interlocutores (Tema 237 STF).
- **Recomenda-se ata notarial** com transcrição literal dos 4 áudios em separado.

## Recomendações
1. Ata notarial dos Docs. 03 (WhatsApp) + Docs. 05-08 (áudios) — orçamento ~R$ 600.
2. Solicitar à operadora extrato de chamadas (CPC 396 — exibição de documento) — confirma silêncio do cliente sobre cancelamento e múltiplas tentativas de resolução.
3. Cliente assina **Declaração de Veracidade** dos prints (Doc. 19, modelo anexo).
```

### Exemplo 2 — Áudio de gravação telefônica do Pedro (cartão clonado)

**Cenário:** Pedro tem 2 áudios: (a) sua própria ligação pra Banco X registrando contestação, (b) áudio que Pedro **gravou de longe** de duas pessoas em padaria comentando "vou fazer compra no cartão dele". O segundo áudio o Pedro acha "interessante" — mas é problemático.

**Saída final (trecho — qualificação):**

```markdown
## Análise por Prova

### Áudio 01 — Ligação do Pedro pro SAC Banco X
- **Modo de obtenção:** Pedro gravou sua própria ligação.
- **Admissibilidade:** ✅ **Lícita** — Tema 237 STF: gravação por um dos interlocutores é prova legítima, mesmo sem aviso prévio à outra parte.
- **Conteúdo:** Pedro reporta lançamento de R$ 2.480; atendente reconhece registro do protocolo nº ...; Pedro pede estorno; atendente recusa.
- **Qualidade técnica:** boa, sem cortes.
- **Recomendação:** **transcrever literalmente** + **ata notarial** + anexar como Doc. 02.

### Áudio 02 — "Gravação na padaria"
- **Modo de obtenção:** Pedro gravou conversa **alheia** de duas pessoas, sem participação no diálogo nem consentimento delas.
- **Admissibilidade:** ❌ **PROVA ILÍCITA** — viola CF art. 5º, X (intimidade e vida privada). Conversa ambiental presencial entre terceiros **não configura interceptação de comunicações** (CF art. 5º, XII + Lei 9.296/96 tratam de comunicações telefônicas/telemáticas) — mas a captação clandestina de diálogo alheio, sem participação nem consentimento do gravador, ofende a intimidade dos interlocutores e contamina a prova.
- **Recomendação:** **NÃO juntar aos autos**. Risco de:
  - Inadmissibilidade da prova (CF art. 5º, LVI — prova ilícita + CPC art. 369);
  - Responsabilização civil por violação de intimidade (CF art. 5º, X);
  - Litigância de má-fé.
- **Alternativa:** se há suspeita real de fraude por terceiros conhecidos, **boletim de ocorrência** + **pedido de instauração de inquérito** seria caminho. Mas a prova em si não entra na ação cível.

## Dossiê Final

| Doc. | Tipo | Status |
|------|------|--------|
| 01 | Fatura cartão (R$ 2.480) | OK |
| 02 | Áudio Pedro × SAC + transcrição + ata notarial | OK ✅ |
| 03 | Protocolo de contestação | OK |
| 04 | Resposta do banco (e-mail) | OK |
| ~~05~~ | ~~Áudio "padaria"~~ | ❌ Não juntar (ilícita) |
| 05 | Extrato bancário com lançamento | OK |
| 06 | Selfie no banco no dia da compra (provando estava em outro local) | OK ✅ |
```

## 8. Notas éticas e jurídicas

- **CPC art. 369:** todos os meios legais de prova.
- **CPC art. 411:** autenticidade de documentos eletrônicos.
- **Tema 237 STF:** gravação por um dos interlocutores.
- **CF art. 5º X, XII:** intimidade e sigilo.
- **Marco Civil da Internet (Lei 12.965/2014):** dados digitais.
- **Lei 9.296/96:** interceptação telefônica — só com autorização.
- **LGPD:** dados de terceiros nas conversas (anonimizar quando não-essencial).
- **Cara de IA:** dossiê é factual + objetivo.

---

## Recursos bundled
- `assets/modelos/dossie-probatorio-base.md` (a popular).
- `assets/modelos/declaracao-veracidade-prints-base.md` (a popular).
- `references/tema-237-stf-gravacao.md` (a popular).
- `references/ata-notarial-prova-digital.md` (a popular).
- `references/marco-civil-prova-digital.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
