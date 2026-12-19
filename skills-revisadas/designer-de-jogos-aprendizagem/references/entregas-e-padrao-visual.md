# Entregas: módulos, notas técnicas de HTML, texto e padrão visual (§6)

Texto da §6 do SKILL.md original. O núcleo fixo de entregas ficou no SKILL.md; aqui estão os módulos por porte, as notas técnicas do jogo em HTML, o texto do material dos participantes e o padrão visual (incluindo IDs do Drive da ECP).

## 6. Entregas

**Módulos oferecidos conforme o porte** (pergunte quais quer; ofereça mais para jogos longos e gamificações):
- Manual do facilitador em **.docx** (objetivo, público, tempo, materiais, preparação, passo a passo, cuidados, pontos de observação, perguntas de processamento, adaptações possíveis).
- Ficha de observação e roteiro de playtest.
- Plano de métricas/avaliação.
- Relatório da simulação com personas.
- Protótipo de telas (virtual).
- Lista de conferência para o validador do conteúdo técnico.
- Plano de divulgação/lançamento (gamificação).
- Ficha de registro pós-aplicação (lições aprendidas).

Antes de gerar arquivos, leia a skill de formato correspondente (pdf, docx, html/artifact). Entregue os arquivos com a ferramenta de envio.

**Jogo em HTML (notas técnicas):**
- Arquivo único e autônomo: CSS, JS, fontes (WOFF em base64, subconjunto latino) e logo (PNG reduzido em base64) embutidos; sem dependências externas — roda no AVA, na intranet ou aberto direto no navegador.
- Conteúdo separado da lógica: todos os casos num único bloco de dados (ex.: `CASOS`), para Fábio editar sem mexer no motor.
- Embaralhe a ordem das opções a cada exibição (evita "a certa é sempre a segunda").
- Acessibilidade: layout responsivo (nada de posição fixa em pixel), alvos de toque grandes, contraste adequado e `prefers-reduced-motion` respeitado; leitura em voz opcional por botão, nunca automática.
- Som, partículas e animações recompensam o esforço, mas vêm depois da pedagogia: nunca substituem dica, retomada ou processamento. Na fase de acabamento, confira que o polimento não mudou a lógica: rode de novo as partidas-limite.
- Não use armazenamento do navegador no arquivo entregue na conversa; para retomar partida e registrar conclusão, registre como pendência o empacotamento para o AVA (SCORM) ou versão com armazenamento local.
- Downloads gerados no próprio navegador: compromisso (.txt) e selo de conclusão (.svg) com o nome do jogador.
- Antes de entregar, rode partidas automatizadas (ex.: Playwright) nos perfis e nos três modos do teste de equilíbrio, em tela de computador e de celular, e confira se não há erros de JavaScript. Olhe capturas de tela.

### Texto do material dos participantes
Curto, direto, próprio e humanizado. Frases curtas em cartas; verbos de ação; sem jargão do método (nada de "D.N.A.", "mecânica", "dinâmica central" no material do jogador); sem cara de IA. O manual e os roteiros podem ser mais completos, mas também objetivos.

### Padrão visual
- **Visual próprio** (padrão): identidade ligada à narrativa/metáfora do jogo; boa legibilidade impressa; ícones simples; cores com contraste.
- **Padrão ECP/TCE-ES** (se Fábio escolher): pasta do Drive `1UQpiix-ppUtHWZoaQU8KTNXi9egkSAka`.
  - Logos: Horizontal Colorida `1BGHHPSPn_xC1TVY3sfAeCi2VDVDlChu0` · Horizontal Branca `12NhLb1jPpiYhZ4-__TqVkYHLCRRmXjAK` · Horizontal PB `1SZZN14jp1Ez1KBPfO27srHQRIdDblSg-` · Vertical Colorida `1jvtlpjEIgj3jIswTZW6mJTrCX0T39gmy` · Vertical Branca `1_a0IFOnsfytiS_ZZy56P7Iapao79b0w6` · Vertical PB `1Desewvi2rVqQPBndo3DwqRYwkBcO-ukD`.
  - Papel timbrado: Google Doc `1hhJb96_lEL8TEA1k_9wVZrWVMdBTg4flT-IAao_02Bs` (logo horizontal no cabeçalho; faixa vertical azul com topo dourado à esquerda; rodapé com telefone, site, redes @tceespiritosanto e endereço em azul).
  - Cores: azul institucional `#1B5F9D`; azul títulos `#0F4761`; azul escuro do selo `#1F4E7D`; dourado `#F9DB72`; cinza do logotipo `#4A4A4C`; cinza secundário `#595959`.
  - Tipografia: títulos em **Play** (bold/regular); corpo em **Aptos**.
  - Baixe os logos pelo Drive (download → base64 → arquivo) e use o logo branco sobre fundo azul.

---
