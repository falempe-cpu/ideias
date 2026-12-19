# LGPD em briefing — como tratar dados sensíveis revelados em consulta

> Referência da Camada 4 do `briefing-cliente` (e do anexo 8 do dossiê). Define o que
> a skill marca, o que mantém, e como orienta o advogado — sem paranoia e sem descuido.
>
> **Base normativa (Lei 13.709/2018 — LGPD):**
> - Art. 5º, I — dado pessoal: informação relacionada a pessoa natural identificada ou identificável.
> - Art. 5º, II — dado pessoal **sensível**: origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou organização religiosa/filosófica/política, dado referente à saúde ou à vida sexual, dado genético ou biométrico.
> - Art. 6º, III — princípio da **necessidade** (minimização): tratar o mínimo necessário pra finalidade.
> - Art. 7º, VI e art. 11, II, "d" — base legal do advogado: **exercício regular de direitos em processo judicial, administrativo ou arbitral** autoriza o tratamento, inclusive de dado sensível, sem consentimento específico.
> - Art. 46 — medidas de segurança no armazenamento.
>
> **Ponto de partida honesto:** o advogado **pode** tratar os dados que o caso exige — a base legal existe. O problema real de LGPD em escritório não é coletar no briefing; é **espalhar** (dado sensível desnecessário em peça pública, dado de terceiro sem propósito, dossiê circulando sem controle).

---

## O modelo em 3 momentos

| Momento | Regra | Por quê |
|---|---|---|
| **Consulta/briefing** | Coleta **completa** — nada de censurar o relato | Sem o quadro inteiro não há avaliação honesta do caso; a base legal (art. 7º, VI / art. 11, II, "d") cobre |
| **Dossiê (interno)** | Dados ficam, mas os sensíveis e os de terceiros são **marcados** no anexo 8 | O dossiê é confidencial e local; a marcação é o mapa pra fase seguinte |
| **Peça (pública)** | Só entra o dado **essencial à tese**; o resto se anonimiza ou omite — decisão item a item, executada em [[construir-peticao]] com conferência do [[revisor-senior]] | Princípio da necessidade (art. 6º, III) + processo é público por padrão (CPC art. 189 traz as exceções de segredo de justiça) |

## O que a skill marca no anexo 8

### Categoria 1 — Dado sensível do próprio cliente (art. 5º, II)

Exemplos: diagnóstico e histórico médico, filiação sindical, religião, vida sexual, biometria.

- **Marca sempre.** Pergunta na hora de fechar o dossiê: "O dado {{X}} é essencial pra tese?"
- Essencial (ex: laudo médico em ação de benefício por incapacidade; filiação sindical em discriminação sindical) → mantém na peça, e avalia pedido de **segredo de justiça** (CPC art. 189, III — casos com dados protegidos por intimidade).
- Não essencial (ex: religião do cliente num caso de cobrança) → não entra na peça.

### Categoria 2 — Dado de terceiro não-parte

Exemplos: CPF do cunhado que emprestou dinheiro, doença da vizinha que presenciou, salário do colega citado de passagem.

- **Marca sempre** — é o vazamento mais comum: o cliente fala de todo mundo, e a IA tende a reproduzir tudo.
- Regra: terceiro só aparece na peça **identificado** se tem papel processual (testemunha, corresponsável, litisconsorte). Fora disso: "um colega de setor", "familiar do autor".
- Dado **sensível** de terceiro (saúde do parente): quase nunca é essencial; default é omitir.

### Categoria 3 — Dado financeiro e identificadores

CPF, RG, conta bancária, salário, dívidas. Não são "sensíveis" na definição do art. 5º, II, mas são dados pessoais com alto risco de dano em vazamento.

- Na peça: usar quando a norma processual exige (qualificação — CPC art. 319, II) ou quando é o próprio objeto (o extrato da cobrança indevida).
- Números de cartão, senhas, tokens revelados no relato: **nunca** entram em documento nenhum — registrar apenas "cliente forneceu dados da conta atingida".

### Categoria 4 — Relato de crime ou de saúde mental

- Admissão de conduta ilícita pelo cliente → não é questão LGPD, é questão estratégica/ética: vai pra seção 6 do dossiê (pontos de atenção), não pro anexo 8.
- Dado de saúde mental (do cliente ou de familiar) → categoria 1/2 com atenção redobrada; em família e criminal é frequente e frequentemente essencial.

## Fluxo operacional da skill

1. **Durante o relato:** não interrompe por causa de dado sensível (interromper censura o cliente). Anota internamente.
2. **No fechamento (Passo 7):** monta o anexo 8 com a tabela `dado | titular | essencial? | tratamento na peça`, perguntando ao advogado apenas os casos ambíguos: "O dado {{X}} de {{terceiro}} é essencial? Se não, marco pra omitir na peça."
3. **Documento entregue pelo cliente com dado de terceiro** (ex: print de grupo de WhatsApp com telefones alheios): marca no quadro de documentos + anexo 8 — "anonimizar na juntada ou juntar só o trecho pertinente".
4. **Nada de envio externo:** briefing e dossiê operam no ambiente local do advogado. A skill não transmite dados a serviço externo.

## Orientações prontas pro advogado (mensagens da skill)

- Dado sensível não essencial detectado: "O relato inclui {{dado}} — não parece necessário pra tese. Marquei pra ficar fora da peça; fica registrado só no dossiê interno."
- Dado sensível essencial: "{{Dado de saúde}} é o coração da tese. Vai pra peça com fundamento; considere requerer segredo de justiça (CPC art. 189, III)."
- Dado de terceiro: "O documento {{X}} expõe {{dado}} de {{terceiro não-parte}}. Sugiro juntar com tarja ou apenas o trecho pertinente."

## Erros que a skill evita

| Erro | Correção |
|---|---|
| "LGPD proíbe coletar isso" | Não proíbe — art. 7º, VI e art. 11, II, "d" cobrem o exercício de direitos em processo. A questão é necessidade, não permissão. |
| Pedir consentimento formal do cliente pra tratar dados do próprio caso | Desnecessário e confuso — a base legal não é consentimento. Transparência sim: informar que os dados serão usados no caso. |
| Anonimizar o **dossiê interno** | O dossiê precisa dos dados completos pra avaliação. Anonimização é pra peça e materiais que circulam. |
| Silenciar dado desfavorável ao cliente "por LGPD" | LGPD não é ferramenta pra esconder fato do caso; omissão estratégica é decisão do advogado, com outro fundamento. |
| Ignorar dados em **documentos** anexos (só olhar o relato) | Prints, extratos e laudos são a maior fonte de dado de terceiro — sempre varrer. |
