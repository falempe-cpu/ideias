# LGPD em contratos — cláusula de proteção de dados por base legal

> Referência da cláusula-núcleo `08-lgpd.md` do `gerar-contrato` ("sempre que há dado pessoal")
> e da trava ⚠️ "cláusula LGPD sem base legal declarada".

---

## O que estabelece

**Lei 13.709/2018 (LGPD)** — o que uma cláusula de tratamento de dados precisa cobrir:

| Elemento | Fundamento | O que a cláusula declara |
|---|---|---|
| Papéis | arts. 5º, VI-VII | Quem é **controlador** e quem é **operador** naquele contrato (pode haver controladoria conjunta) |
| Base legal | art. 7º (e art. 11 pra dado sensível) | Qual hipótese autoriza o tratamento — nomeada, não genérica |
| Finalidade | art. 6º, I-III | Pra quê os dados serão tratados; vedação de uso além do escopo |
| Instruções ao operador | art. 39 | Operador trata **segundo as instruções do controlador** |
| Segurança | art. 46 | Medidas técnicas e administrativas proporcionais |
| Incidentes | art. 48 | Dever de comunicação entre as partes (prazo contratual) e à ANPD quando cabível |
| Direitos dos titulares | art. 18 | Como as partes cooperam pra atender requisições |
| Término | art. 15-16 | Eliminação ou devolução dos dados ao fim do contrato, ressalvadas retenções legais |
| Responsabilidade | arts. 42-44 | Alocação de responsabilidade e regresso entre controlador e operador |

**Escolha da base legal (o coração da cláusula):**

- **Execução de contrato** (art. 7º, V) — dados do próprio contratante necessários pra prestar o serviço. A base mais comum em contrato.
- **Legítimo interesse** (art. 7º, IX) — exige teste de balanceamento; não serve pra dado sensível.
- **Obrigação legal** (art. 7º, II) — retenções fiscais, trabalhistas.
- **Consentimento** (art. 7º, I) — só quando nenhuma outra base cabe; destacado e revogável. **Não** usar como muleta universal.
- **Dado sensível** (art. 11) — rol próprio e mais estreito; se o contrato envolve saúde/biometria, a cláusula sobe de nível (a pergunta da triagem da skill existe pra isso).

## Como aplicar nesta skill

1. Triagem detectou dado pessoal → cláusula 08 entra **sempre**, dimensionada: tratamento incidental (dados cadastrais das partes) pede cláusula enxuta; tratamento como objeto (software, marketing, saúde) pede cláusula completa com anexo de escopo (categorias de dados, titulares, finalidades, prazo).
2. A skill **nomeia a base legal** na cláusula — "em conformidade com a LGPD" sem base declarada é exatamente a não-conformidade que a Camada 4 marca.
3. Definir papéis pela realidade fática (quem decide finalidades e meios é controlador), não pelo rótulo que a parte prefere.
4. Contrato com transferência internacional de dados → sinalizar capítulo específico (arts. 33-36) e regulamentação da ANPD — conferir o ato vigente.

## Armadilhas

- **Pedir consentimento pra tudo.** Consentimento é revogável e frágil — se a execução do contrato já cobre, invocá-lo cria risco desnecessário.
- **Cláusula espelho ("cada parte cumprirá a LGPD").** Sem papéis, base e finalidade, é decorativa — não passa na trava da skill.
- **Ignorar o fim do contrato.** Sem regra de eliminação/devolução, os dados ficam em limbo — e a responsabilidade também.
- **Copiar DPA estrangeiro (GDPR) sem adaptação.** Institutos não são idênticos (bases legais, autoridade, sanções) — traduzir não é adequar.

> ⚠️ Apoio interno da skill — confira o inteiro teor e a vigência na fonte oficial antes de citar em peça.
