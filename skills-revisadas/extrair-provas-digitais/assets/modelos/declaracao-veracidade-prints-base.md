<!-- Modelo-base da skill extrair-provas-digitais — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos dados do cliente e do dossiê probatório.
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Finalidade: o cliente declara, sob sua responsabilidade, que os prints e arquivos
  digitais entregues são fiéis aos originais — reforça a autenticidade documental
  (CPC arts. 369 e 411) e integra o dossiê como documento próprio.
- A declaração NÃO substitui ata notarial: para provas críticas, recomendar ata
  notarial em separado (ver references/ata-notarial-prova-digital.md).
- Colher assinatura física ou eletrônica com data.
-->

# DECLARAÇÃO DE VERACIDADE DE PROVAS DIGITAIS

Eu, **{{NOME_CLIENTE}}**, {{NACIONALIDADE}}, {{ESTADO_CIVIL}}, {{PROFISSAO}}, CPF {{CPF_CLIENTE}}, RG {{RG_CLIENTE}}, residente em {{ENDERECO_CLIENTE}}, {{CIDADE_CLIENTE}}/{{UF_CLIENTE}}, DECLARO, para todos os fins de direito, que:

1. As capturas de tela (prints), conversas, e-mails, áudios e demais arquivos digitais relacionados abaixo foram por mim obtidos e entregues ao(à) advogado(a) {{NOME_ADVOGADO}}, OAB/{{UF_OAB}} nº {{NUMERO_OAB}}, para instruir {{FINALIDADE}}; <!-- ex.: ação em face de {{FORNECEDOR}} -->

2. Os arquivos são **cópias fiéis e íntegras** do conteúdo original existente em meus dispositivos e contas ({{DISPOSITIVOS_E_CONTAS}}), **sem qualquer edição, corte, montagem ou alteração** de conteúdo, datas ou participantes; <!-- ex.: celular marca/modelo, nº de linha, conta de e-mail -->

3. Os originais permanecem preservados em {{LOCAL_PRESERVACAO}} e ficam à disposição do Juízo e de eventual perícia; <!-- ex.: no próprio aparelho + backup em nuvem -->

4. [SE gravações] As gravações relacionadas foram realizadas **por mim, na condição de interlocutor(a)** das conversas gravadas; <!-- licitude: Tema 237 STF — ver references/tema-237-stf-gravacao.md -->

5. [SE conversas com terceiros] As conversas relacionadas estão **íntegras**, sem supressão de mensagens que alterem o contexto do diálogo; <!-- conversa parcial gera risco de descontextualização — a parte contrária pode pedir a íntegra -->

6. Autorizo o(a) advogado(a) acima identificado(a) a juntar os arquivos aos autos e a extrair deles as transcrições necessárias;

7. Estou ciente de que declaração falsa pode configurar os crimes de falsidade ideológica (CP art. 299) e sujeitar-me às sanções por litigância de má-fé (CPC arts. 79-81).

## Relação dos arquivos declarados

<!-- Uma linha por item do dossiê — numeração espelha o índice do dossiê probatório -->

| Doc. | Tipo | Data do conteúdo | Descrição sucinta | Arquivo (nome/formato) | [SE aplicável] Hash SHA-256 |
|------|------|------------------|-------------------|------------------------|------------------------------|
| {{NUM_DOC_1}} | {{TIPO_1}} | {{DATA_1}} | {{DESCRICAO_1}} | {{ARQUIVO_1}} | {{HASH_1}} |
| {{NUM_DOC_2}} | {{TIPO_2}} | {{DATA_2}} | {{DESCRICAO_2}} | {{ARQUIVO_2}} | {{HASH_2}} |
| {{NUM_DOC_N}} | {{TIPO_N}} | {{DATA_N}} | {{DESCRICAO_N}} | {{ARQUIVO_N}} | {{HASH_N}} |

**Total de itens declarados:** {{TOTAL_ITENS}}

Por ser expressão da verdade, firmo a presente declaração.

{{CIDADE}}, {{DATA}}.

___________________________________
**{{NOME_CLIENTE}}**
CPF {{CPF_CLIENTE}}

[SE assinatura eletrônica] <!-- indicar plataforma e código de verificação -->
Assinado eletronicamente via {{PLATAFORMA_ASSINATURA}} — código de verificação {{CODIGO_VERIFICACAO}}.

---

<!-- Nota interna ao escritório (remover antes de colher a assinatura, se preferir):
- Esta declaração entra no dossiê como Doc. próprio — numerar no índice do
  dossiê probatório (modelo dossie-probatorio-base.md).
- Se algum item da relação envolver gravação NÃO feita pelo cliente como
  interlocutor, retirar o item: prova ilícita não entra no dossiê nem nesta
  declaração (ver Passo 5 da SKILL.md).
- Conferir que a numeração dos Docs. aqui espelha exatamente o índice do dossiê. -->
