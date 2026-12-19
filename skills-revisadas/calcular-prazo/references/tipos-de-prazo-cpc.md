# Tipos de prazo — catálogo com fundamento legal

> Referência do Passo 2 do `calcular-prazo` (pergunta "que tipo de prazo?") e do Passo 3
> (parâmetros passados ao `scripts/calcular_prazo.py`). Só prazos **processuais** — prescrição/decadência ficam fora desta skill.

---

## O que estabelece

**Regra geral (CPC):** prazos processuais em **dias úteis** (art. 219); contagem exclui o dia do começo e inclui o do vencimento (art. 224); começa no primeiro dia útil seguinte (art. 224, §3º); suspensão de 20/12 a 20/01 (art. 220).

### Prazos mais comuns (CPC)

| Ato | Prazo | Fundamento | Nota de contagem |
|---|---|---|---|
| Contestação | 15 dias úteis | art. 335 | Termo inicial varia por inciso (audiência, pedido de cancelamento, citação — cruzar com art. 231) |
| Réplica (manifestação sobre contestação) | 15 dias úteis | arts. 350-351 | Da intimação |
| Apelação | 15 dias úteis | art. 1.003, §5º | Da intimação da sentença |
| Contrarrazões | 15 dias úteis | art. 1.003, §5º | |
| Agravo de instrumento | 15 dias úteis | arts. 1.003, §5º e 1.015 | Da intimação da decisão |
| Embargos de declaração | **5 dias úteis** | art. 1.023 | Interrompem o prazo dos demais recursos (art. 1.026) |
| Cumprimento de sentença — pagamento voluntário | 15 dias | art. 523 | Natureza da contagem (úteis/corridos) já foi controvertida — **conferir o entendimento vigente do STJ** |
| Impugnação ao cumprimento | 15 dias úteis | art. 525 | Inicia após o prazo do art. 523, sem nova intimação |

### Termo inicial — art. 231 (o campo minado)

- Citação **postal**: data de **juntada do AR aos autos** (art. 231, I) — não a data do recebimento. Input obrigatório 1b da skill.
- Citação por **oficial de justiça**: juntada do mandado cumprido (art. 231, II).
- Citação/intimação **eletrônica**: consultar a regra do sistema (portal eletrônico tem prazo de consulta ficta) — conferir a Lei 11.419/2006 e as resoluções do tribunal.

### Prazos diferenciados e regimes especiais

| Situação | Regra | Fundamento |
|---|---|---|
| Fazenda Pública | Prazo em **dobro** para todas as manifestações | art. 183 |
| Ministério Público | Dobro | art. 180 |
| Defensoria Pública | Dobro | art. 186 |
| Litisconsortes com procuradores distintos (escritórios distintos) | Dobro — **apenas em autos físicos** | art. 229 e §2º |
| Juizados Especiais (Lei 9.099/1995) | Dias úteis (alteração legislativa posterior à lei original) | conferir art. 12-A da Lei 9.099/1995 |
| Processo do trabalho | Dias úteis (CLT art. 775); recesso: CLT art. 775-A | Recurso ordinário: 8 dias (Lei 5.584/1970 / CLT art. 895) |
| Prazos administrativos | Frequentemente em dias **corridos** — depende da lei do procedimento | passar `--tipo corridos` ao script |

## Como aplicar nesta skill

1. O tipo escolhido no Passo 2 define: nº de dias, modo (úteis/corridos), termo inicial e multiplicadores (dobro).
2. Termo inicial duvidoso (citação postal, sistema eletrônico) → a skill **pergunta antes de calcular** — é a maior fonte de prazo errado.
3. Tipo fora do catálogo → advogado informa dias + fundamento, e a skill registra a fonte na saída.
4. Embargos de declaração pendentes → alertar que o prazo recursal foi interrompido e recomeça inteiro (art. 1.026).

## Armadilhas

- **Contar da data da citação em vez da juntada do AR** (art. 231, I) — erro clássico e fatal.
- **Aplicar o dobro do art. 229 em processo eletrônico** — o §2º exclui autos eletrônicos.
- **Assumir dias úteis em prazo administrativo ou material** — a regra do art. 219 é do processo civil, não do universo.
- **Esquecer a interrupção por embargos de declaração** e devolver "prazo vencido" quando ele recomeçou.

> ⚠️ Apoio interno da skill — confira o inteiro teor e a vigência na fonte oficial antes de citar em peça.
