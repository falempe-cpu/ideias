# Redigir parecer — exemplos

> Exemplos de uso completos, movidos do SKILL.md. Leia quando precisar ver o fluxo inteiro aplicado a um caso (diálogo por camadas + trecho da saída final).

> Partes, parecerista, OAB e valores são fictícios. As probabilidades dos cenários são ilustrativas do formato, não estimativas reais.

### Exemplo 1 — Parecer empresarial sobre cláusula penal B2B (saída de analisar-jurisprudencia)

**Cenário:** Continuação do Exemplo 2 de `analisar-jurisprudencia`. Cliente (empresa contratante) quer saber se vale insistir na cláusula penal de 20% no contrato B2B atual ou se deve reduzir pra 10% pra evitar litígio.

**Diálogo abreviado:**

> [T0] Skill: [perfil carregado — empresarial primário]
>
> [T1] Skill: "Questão em 1 frase? Público ou interno?"
> Adv: "Validade de cláusula penal de 20% em contrato B2B simétrico, e recomendação ao cliente. Interno (decisão de negociação, não vai pra terceiros)."
>
> [T2] Skill: "Cliente, interesse, fatos relevantes, horizonte?"
> Adv: "Cliente: indústria média (100M faturamento). Interesse: manter cláusula penal alta pra desincentivar inadimplência. Fatos: contrato vence em 30 dias, contraparte (distribuidor similar porte) pediu redução pra 10%. Horizonte: 15 dias pra decidir negociação."
>
> [T3] Skill: [chama pesquisa-juridica + analisar-jurisprudencia em paralelo — mapeia jurisprudência sobre cláusula penal B2B] [chama analisar-documentos sobre o contrato vigente]
>
> Skill: "Mapeamento: não há tema repetitivo específico sobre teto de cláusula penal B2B. A âncora normativa é o CC art. 413 (redução equitativa pelo juiz quando manifestamente excessiva). Como heurística de prática contratual do escritório, percentuais até ~25% em B2B simétrico têm sido sustentados — mas cada caso exige demonstração de razoabilidade vs prejuízo previsível. Doutrina a verificar em fonte antes de citar em peça."
>
> [T4] Skill: ✅ Sem sinais.
>
> [Passo 6] IRAC:
> - **Issue:** A cláusula penal de 20% em contrato B2B simétrico é exigível em juízo?
> - **Rule:** CC art. 412 (teto: valor da obrigação principal) + CC art. 413 (redução equitativa se manifestamente excessiva).
> - **Application:** contrato é B2B simétrico (cliente e contraparte são empresas equivalentes); 20% está dentro do teto-conforto de ~25% (heurística de prática contratual do escritório, sem tema repetitivo específico); prejuízo previsível em caso de inadimplência supera o valor.
> - **Conclusion:** Exigível, com condições.
>
> [Passo 7] Cenários:
> - 🟢 Otimista (~70%): contraparte adere; se descumprir, cláusula é executada.
> - 🟡 Base (~20%): contraparte aceita 15% como compromisso. Mantém desincentivo.
> - 🔴 Pessimista (~10%): contraparte questiona judicialmente; juízo aplica equidade e reduz; **mas** mesmo reduzido, custos de discussão valem.
>
> [Passo 8] Recomendação: manter 20%, com 2 cláusulas mitigadoras (proporcionalidade ao dano efetivamente verificado + foro arbitral). Se contraparte recusar firme, compromisso em 15%.
>
> [Passo 9.5] [anti-IA pass]
> [Passo 10] [revisor-senior]
>
> [Passo 11] "Parecer interno pronto. Sinal: 🟢 Verde pra manter cláusula com cláusulas mitigadoras. Quer encaminhar pra [[gerar-contrato]] revisar a redação atual?"

**Saída final (trecho — síntese + recomendação):**

```markdown
# Parecer Jurídico — Cláusula Penal 20% B2B

**Parecerista:** Dr. João da Silva, OAB/SP 123.456
**Cliente:** Indústria XYZ S.A.
**Tipo:** parecer interno
**Data:** 05/06/2026
**Referência:** consulta de 03/06/2026

## Síntese

Trata-se de consulta sobre a validade da cláusula penal de 20% inserida no contrato de distribuição em vias de renovação.

**Recomendação:** manter a cláusula em 20%, ajustando dois pontos (proporcionalidade ao dano efetivo + foro arbitral). Se houver recusa firme da contraparte, ceder até 15% — abaixo disso, perde-se a função desincentivadora que motiva sua inclusão.

[...]

## Cenários

### 🟢 Cenário otimista (probabilidade ~70%)
Contraparte adere à cláusula de 20% após demonstração da razoabilidade do percentual frente ao prejuízo previsível. Em caso de inadimplência futura, cláusula é executada integralmente (sujeito à redução equitativa do CC art. 413 se desproporcional ao dano efetivo).

### 🟡 Cenário base (probabilidade ~20%)
Contraparte aceita meio-termo em 15%. Função desincentivadora razoavelmente preservada.

### 🔴 Cenário pessimista (probabilidade ~10%)
Contraparte questiona judicialmente. Juízo aplica equidade e reduz para 10-12%. Custos de discussão (~R$ 80-120k em honorários de litígio) ainda compensam o desincentivo gerado.

## Recomendação acionável

1. **Manter cláusula em 20%**, condicionada a:
   - Inclusão de cláusula expressa de proporcionalidade ao prejuízo efetivamente verificado (mitiga o risco de redução equitativa via CC art. 413).
   - Inclusão de cláusula compromissória de arbitragem (foro Câmara X) — reduz custo e tempo de eventual disputa.

2. **Margem de negociação:** ceder até 15% se a contraparte for firme. Abaixo de 15%, recomendar não renovar contrato (a cláusula perde função).

3. **Eventos a monitorar:**
   - Decisões do STJ sobre redução equitativa (CC art. 413) que aproximem o teto-conforto (atualmente ~25%, heurística do escritório) de 20%.
   - Eventual afetação de RE/REsp repetitivo sobre o tema (hoje inexistente).

## Ressalvas formais

Este parecer:
- Aborda apenas a validade da cláusula penal sob a perspectiva dos arts. 412 e 413 do CC. Outros aspectos do contrato não foram analisados.
- É válido enquanto não houver tema repetitivo ou súmula fixando teto pra cláusula penal B2B e enquanto o cenário regulatório atual se mantiver.
- Aceita como verdadeiras as premissas declaradas pelo cliente: simetria de poder econômico (faturamento ~100M, equiparáveis); função desincentivadora pretendida.
- Não substitui parecer técnico-econômico sobre a razoabilidade do percentual em relação ao prejuízo previsível.

_Dr. João da Silva — OAB/SP 123.456_
_São Paulo, 05/06/2026_
```

---

### Exemplo 2 — Parecer onde a recomendação contraria o desejo declarado do cliente

**Cenário:** Cliente PF quer saber se pode demandar antigo empregador por dano moral 4 anos depois da dispensa. Quer entrar com ação.

**Diálogo abreviado:**

> [T1] Skill: "Questão? Público ou interno?"
> Adv: "Viabilidade de ação por dano moral contra ex-empregador 4 anos após dispensa. Cliente já anunciou que quer entrar. Interno."
>
> [T2] Skill: [coleta — cliente PF, ex-encarregado, dispensa em 06/2022, fatos do alegado assédio entre 2020-2022]
>
> [T3] Skill: [pesquisa-juridica + analisar-jurisprudencia]
> Skill: "Mapeamento: prescrição de pretensão trabalhista (CLT art. 11) — 2 anos do fim do contrato, com prazo nuclear de 5 anos pra pleitos do período. Dano moral trabalhista decorrente da relação de emprego está sujeito a essa prescrição. Cliente dispensado em 06/2022; ação ajuizada em 06/2026 está prescrita."
>
> [T4] Skill: ⚠️ "Detectei parecer-tarefa: cliente já decidiu entrar. Análise honesta aponta prescrição. Vou escrever o que vejo. Você decide o que entrega ao cliente."
>
> [Passo 6] IRAC:
> - **Issue:** Há viabilidade de ação por dano moral contra ex-empregador, sendo a dispensa em 06/2022 e a propositura prevista pra 06/2026?
> - **Rule:** CLT art. 11, I + Súmula 308 TST + jurisprudência consolidada.
> - **Application:** decorrido prazo bienal pós-término do contrato.
> - **Conclusion:** prescrita.
>
> [Passo 7] Cenários:
> - 🟢 Otimista: nenhum. Prescrição é matéria de ordem pública.
> - 🟡 Base (~5%): ação ajuizada e juízo aplica prescrição de ofício; perda de honorários + tempo + frustração do cliente.
> - 🔴 Pessimista (~95%): mesma extinção sem mérito + risco de condenação em honorários sucumbenciais ao cliente.
>
> [Passo 8] Recomendação: **não ajuizar**. Carta franca ao cliente explicando prescrição. Se cliente insistir, contrato de honorários com transparência sobre cenário.
>
> [Passo 9.5] [anti-IA pass]
> [Passo 10] [revisor-senior]
>
> [Passo 11] Skill: "Sinal: 🔴 Vermelho. Recomendação contrária ao desejo do cliente. Quer apresentar o parecer como está, ou refazer com escopo diferente (ex: viabilidade de ação cível por dano moral genérico fora da CLT — pode ter prazo diferente)?"
>
> Adv: "Apresenta como está. Se ele insistir, conversa franca sobre custos."

**Saída final (trecho — recomendação):**

```markdown
## Recomendação acionável

**Não ajuizar reclamação trabalhista**. A pretensão está prescrita (CLT art. 11, I; prescrição bienal pós-término do contrato).

Há duas alternativas:

1. **Análise cível autônoma:** investigar se os fatos alegados configuram dano moral fora do contexto da relação de emprego (exposição pública pós-dispensa, difamação posterior, etc.). Prazo prescricional cível é trienal (CC art. 206 §3º V) — se há fatos de 06/2023 em diante, pode caber.

2. **Comunicação franca ao cliente:** apresentar o parecer + cenário realista. Se o cliente, mesmo informado, decidir ajuizar, formalizar contrato com transparência sobre o cenário pessimista (95% probabilidade de extinção sem mérito + risco de honorários sucumbenciais).

A função do advogado, neste caso, é informar honestamente — e respeitar a decisão informada do cliente quanto a litigar ou não.
```
