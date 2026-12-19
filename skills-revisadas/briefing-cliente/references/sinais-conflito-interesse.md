# Sinais de conflito de interesse — detecção e protocolo de decisão

> Referência da Camada 4 (Passo 6) do `briefing-cliente`. A skill roda o cross-check
> silenciosamente; este guia define **o que procurar**, **como classificar** e **o que
> fazer** quando bate.
>
> **Base normativa:**
> - Código de Ética e Disciplina da OAB (Res. 02/2015): art. 19 (postulação contra ex-cliente ou ex-empregador exige resguardo do sigilo) e art. 20 (conflito sobreveniente entre constituintes: o advogado opta por um mandato e renuncia aos demais).
> - CED, arts. 35 a 38 — o sigilo profissional permanece **depois** do fim do mandato; é ele que torna a atuação contra ex-cliente tão delicada.
> - Código Penal, art. 355 — patrocínio infiel (caput) e tergiversação (parágrafo único: defender, na mesma causa, simultânea ou sucessivamente, partes contrárias). É crime, não só infração disciplinar.
>
> **Princípio operacional:** a skill **detecta e pausa**; quem decide é a banca. Falso negativo aqui é catastrófico; falso positivo custa 5 minutos de verificação. Na dúvida, sinaliza.

---

## Onde a skill procura

Cross-check dos nomes coletados no briefing (cliente, contraparte, terceiros, sócios e administradores citados) contra:

1. `base/clientes-historico/` — clientes atuais e passados do escritório (quando a [[base-conhecimento]] populou).
2. Casos recusados registrados (uma consulta anterior também gera dever de sigilo sobre o que foi revelado).
3. O próprio relato — o cliente às vezes entrega o conflito falando ("meu cunhado, que já foi cliente de vocês...").

Sem base populada, a skill não tem como cruzar sozinha — então **pergunta ao advogado**: "A contraparte {{X}} ou alguém ligado a ela já foi cliente, adversário ou consultou o escritório?"

## Tabela de sinais

| # | Sinal | Gravidade | Exemplo |
|---|---|---|---|
| S1 | Contraparte é **cliente atual** do escritório (qualquer matéria) | 🚨 Bloqueante | Empresa que o escritório defende no trabalhista aparece como ré em ação de consumidor do novo cliente |
| S2 | Contraparte é **ex-cliente**, e o novo caso tem relação com fatos/informações do mandato anterior | 🚨 Bloqueante | Ex-cliente empresarial; novo cliente quer processá-lo por contrato que o escritório redigiu |
| S3 | Contraparte é ex-cliente, caso **sem** relação com o mandato anterior | ⚠️ Alta — decisão da banca | CED art. 19 admite postular contra ex-cliente resguardando sigilo; prudência manda avaliar aparência de deslealdade |
| S4 | Dois clientes do escritório em **polos opostos** da mesma disputa | 🚨 Bloqueante | Sócios em litígio entre si, ambos clientes da casa (CED art. 20: optar por um, renunciar aos demais) |
| S5 | Contraparte **consultou** o escritório sobre esses mesmos fatos (mesmo sem contratar) | 🚨 Bloqueante | O outro lado fez consulta semana passada; o que revelou está sob sigilo |
| S6 | Advogado/sócio tem **interesse pessoal ou patrimonial** no desfecho | 🚨 Bloqueante | Contraparte é empresa da qual sócio do escritório é investidor; parente próximo envolvido |
| S7 | Novo caso **contradiz tese** que o escritório sustenta pra outro cliente em caso pendente semelhante | ⚠️ Alta | Defender validade de cláusula X aqui e nulidade da mesma cláusula acolá — risco técnico e reputacional |
| S8 | Cliente quer processar **ex-empregador que é cliente/parceiro** do escritório em outra frente | ⚠️ Alta | Variante do S1/S3 com relação comercial em vez de mandato |
| S9 | Terceiro relevante (testemunha-chave, corresponsável) é cliente da casa | ⚠️ Média | Testemunha necessária é cliente; risco de constrangimento e de uso indevido de informação |
| S10 | Caso em **área vedada** do `escritorio.md` | ⚠️ Roteamento (não é conflito ético, mas trava igual) | Escritório só atua no polo passivo trabalhista e o lead quer polo ativo — ver Exemplo 2 do SKILL.md |

## Protocolo de decisão

```
Sinal detectado
  ├─ 🚨 (S1, S2, S4, S5, S6)
  │    1. PAUSA imediata — não coletar mais fatos do lead a partir daqui
  │       (quanto mais ele revela, maior o problema se o caso for recusado).
  │    2. Informar sem expor sigilo alheio: "Identificamos possível impedimento
  │       interno. Precisamos verificar antes de seguir."
  │    3. Levar à banca com: nomes cruzados, natureza da relação anterior, matéria.
  │    4. Decisão da banca:
  │       - Confirmado → declinar ([[gerar-contrato]] tipo declinatória, com
  │         indicação de colega). NUNCA revelar ao lead o motivo específico
  │         se isso expõe informação do outro cliente.
  │       - Afastado (homônimo, relação irrelevante) → registrar a verificação
  │         no dossiê e retomar o briefing.
  │
  └─ ⚠️ (S3, S7, S8, S9)
       1. Briefing pode continuar, mas o dossiê marca o ponto de atenção.
       2. Decisão de aceitar exige registro escrito da análise da banca
          (por que entendeu não haver impedimento).
       3. Se aceito: barreira de informação interna quando aplicável
          (quem atendeu o outro cliente não atua neste caso).
```

## Regras que a skill nunca quebra

1. **Detecção não é decisão.** A skill classifica e apresenta; aceitar ou declinar é ato privativo da banca.
2. **Sigilo na recusa.** A declinatória não diz "porque a contraparte é nosso cliente" — diz que o escritório está impedido de atuar, ponto. Explicar o motivo pode violar o sigilo do outro cliente.
3. **Consulta gera sigilo.** Caso recusado ou mera consulta entra no histórico com o mesmo peso de caso contratado, pros cross-checks futuros.
4. **Homônimos existem.** Antes de pausar por S1-S5, conferir CPF/CNPJ ou contexto; se não der pra confirmar, apresentar como "possível conflito — verificar identidade".
5. **Registrar sempre.** Toda verificação (positiva ou negativa) fica no dossiê, seção 6 — é a prova de diligência do escritório.

## O que registrar no dossiê (seção 6)

```markdown
- **Conflito de interesse:** cross-check executado em {{data}} contra base de
  {{N}} registros. Resultado: {{nenhum sinal | sinal S{{n}} — descrição curta}}.
  {{Se sinal: decisão da banca em {{data}}: {{aceitar com barreira | declinar}} —
  registrada por {{sócio}}.}}
```
