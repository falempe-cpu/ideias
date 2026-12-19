/**
 * docx_helpers.js — helpers para o documento "Pontos Identificados"
 *
 * USO
 *   const H = require('/caminho/para/docx_helpers.js');
 *   const c = [];
 *   c.push(H.titulo('PONTOS IDENTIFICADOS APÓS ANÁLISE DA DOCUMENTAÇÃO DO PROCESSO'));
 *   c.push(H.h1('1. Os valores em confronto'));
 *   c.push(H.p('Texto corrido.'));
 *   ...
 *   H.build(c, { cabecalho: 'Processo 0000000-00.0000.0.00.0000  —  Nome da Parte',
 *                saida: '/mnt/user-data/outputs/Pontos_Identificados_Analise_Documentacao.docx' });
 *
 * API (todas retornam Paragraph/Table prontos para o array de children)
 *   titulo(txt)                       título principal centralizado, 15 pt
 *   subtitulo(txt)                    linha em itálico abaixo do título
 *   h1(txt)                           título de seção, 13 pt, azul, linha inferior
 *   h2(txt)                           subtítulo, 12 pt, azul
 *   p(txt|[runs], opts)               parágrafo justificado 12 pt; opts: b, i, color, align, after, before, size
 *   t(txt, opts)                      TextRun para compor parágrafos mistos (negrito parcial etc.)
 *   bul(txt|[runs])                   marcador
 *   quote([linhas])                   bloco monoespaçado (Consolas 11) com barra lateral — para transcrições e contas
 *   box(titulo, texto|[textos], cor)  caixa com borda esquerda grossa; cores: H.AZ (método), H.VERDE (destaque)
 *   resumo([paragrafos])              caixa "EM RESUMO" verde de fundo claro para a primeira página
 *   destaque(txt)                     pergunta/frase em negrito com barra lateral verde
 *   tag(peso, descricao, cor)         etiqueta "▸ Peso alto · descrição" sob um h2; cores: H.VERM, H.AMB, H.CINZA_ESC
 *   q(num, txt|[runs])                quesito numerado com recuo pendente ("B.4", ...)
 *   tabela(cols, header, rows, opts)  tabela; cols em DXA (soma = H.W); rows: array de strings ou {c:[...], shade:'HEX'}
 *                                     opts: boldFirst, rightCols:[i], noHeader
 *   sp(n)                             espaçador vertical (twips)
 *   pageBreak()                       quebra de página
 *   build(children, {cabecalho, saida})  monta e grava o .docx
 *
 * CONSTANTES
 *   H.W       largura útil (9360 DXA, A4 retrato com margens de 1,9 cm)
 *   H.AZ, H.VERDE, H.VERM, H.AMB, H.CINZA, H.CINZA_ESC, H.SOMBRA_VERDE, H.SOMBRA_VERM, H.SOMBRA_AMB
 *
 * Tipografia fixa: h1 13 pt · h2 12 pt · corpo 12 pt · tabelas 11 pt · quote Consolas 11 pt.
 * Linhas de tabela não partem entre páginas. Não coloque pageBreak() logo depois de tabela longa.
 */

const fs = require('fs');
const d = require('docx');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, AlignmentType, BorderStyle, ShadingType, VerticalAlign,
  Header, Footer, PageNumber, LevelFormat, convertInchesToTwip, PageBreak
} = d;

const W = 9360;
const AZ = '1F3864';
const VERDE = '375623';
const VERM = '9C0006';
const AMB = '7F6000';
const CINZA = 'F2F2F2';
const CINZA_ESC = '7F7F7F';
const SOMBRA_VERDE = 'E2EFDA';
const SOMBRA_VERM = 'FCE4E4';
const SOMBRA_AMB = 'FFF2CC';

function t(txt, o = {}) {
  return new TextRun({
    text: txt, bold: !!o.b, italics: !!o.i,
    color: o.color || '000000', size: o.size || 24, font: 'Calibri'
  });
}

function p(txt, o = {}) {
  return new Paragraph({
    alignment: o.align || AlignmentType.JUSTIFIED,
    spacing: { before: o.before || 0, after: o.after === undefined ? 120 : o.after, line: 276 },
    indent: o.indent ? { left: o.indent } : undefined,
    children: Array.isArray(txt) ? txt : [t(txt, o)]
  });
}

function titulo(txt) {
  return new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 60 },
    children: [t(txt, { b: true, size: 30, color: AZ })]
  });
}

function subtitulo(txt) {
  return new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 280 },
    children: [t(txt, { size: 22, color: '404040', i: true })]
  });
}

function h1(txt) {
  return new Paragraph({
    spacing: { before: 360, after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: AZ, space: 4 } },
    children: [t(txt, { b: true, size: 26, color: AZ })]
  });
}

function h2(txt) {
  return new Paragraph({
    spacing: { before: 260, after: 100 },
    children: [t(txt, { b: true, size: 24, color: AZ })]
  });
}

function bul(txt, o = {}) {
  return new Paragraph({
    numbering: { reference: 'bul', level: 0 },
    spacing: { after: 70, line: 276 },
    alignment: AlignmentType.JUSTIFIED,
    children: Array.isArray(txt) ? txt : [t(txt, o)]
  });
}

function quote(lines) {
  return new Paragraph({
    spacing: { before: 100, after: 140, line: 240 },
    indent: { left: 400 },
    border: { left: { style: BorderStyle.SINGLE, size: 12, color: '8496B0', space: 10 } },
    children: lines.flatMap((l, i) => i === 0
      ? [new TextRun({ text: l, font: 'Consolas', size: 22, color: '333333' })]
      : [new TextRun({ text: l, font: 'Consolas', size: 22, color: '333333', break: 1 })])
  });
}

function box(title, body, cor) {
  const bodyArr = Array.isArray(body) ? body : [body];
  return new Table({
    columnWidths: [W], width: { size: W, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: cor },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: cor },
      left: { style: BorderStyle.SINGLE, size: 18, color: cor },
      right: { style: BorderStyle.SINGLE, size: 4, color: cor },
      insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE }
    },
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: W, type: WidthType.DXA },
        margins: { top: 120, bottom: 120, left: 160, right: 160 },
        children: [p(title, { b: true, color: cor, after: 60 }),
          ...bodyArr.map((x, i) => Array.isArray(x) ? p(x, { after: i === bodyArr.length - 1 ? 0 : 60 })
            : p(x, { after: i === bodyArr.length - 1 ? 0 : 60 }))]
      })]
    })]
  });
}

function resumo(paragrafos) {
  return new Table({
    columnWidths: [W], width: { size: W, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 12, color: VERDE },
      bottom: { style: BorderStyle.SINGLE, size: 12, color: VERDE },
      left: { style: BorderStyle.SINGLE, size: 24, color: VERDE },
      right: { style: BorderStyle.SINGLE, size: 12, color: VERDE },
      insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE }
    },
    rows: [new TableRow({ children: [new TableCell({
      width: { size: W, type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: 'F2F7EE', color: 'auto' },
      margins: { top: 150, bottom: 150, left: 180, right: 180 },
      children: [
        p('EM RESUMO', { b: true, color: VERDE, after: 100, size: 22 }),
        ...paragrafos.map((x, i) => p(x, { after: i === paragrafos.length - 1 ? 0 : 80 }))
      ]
    })] })]
  });
}

function destaque(txt) {
  return new Paragraph({
    spacing: { before: 60, after: 160 }, indent: { left: 300 },
    border: { left: { style: BorderStyle.SINGLE, size: 18, color: VERDE, space: 10 } },
    children: [t(txt, { b: true })]
  });
}

function tag(peso, descricao, cor) {
  return new Paragraph({
    spacing: { before: 0, after: 140 },
    indent: { left: 40 },
    children: [
      t('\u25B8 ', { color: cor, size: 20 }),
      t(peso, { b: true, color: cor, size: 20 }),
      t('   \u00B7   ' + descricao, { color: '595959', size: 20 })
    ]
  });
}

function q(n, txt) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 90, line: 276 },
    indent: { left: 460, hanging: 340 },
    children: [t(n + '  ', { b: true }), ...(Array.isArray(txt) ? txt : [t(txt)])]
  });
}

function tabela(cols, header, rows, opts = {}) {
  const mk = (cells, isH, shade) => new TableRow({
    tableHeader: !!isH, cantSplit: true,
    children: cells.map((c, i) => new TableCell({
      width: { size: cols[i], type: WidthType.DXA },
      verticalAlign: VerticalAlign.CENTER,
      margins: { top: 70, bottom: 70, left: 100, right: 100 },
      shading: (isH ? { type: ShadingType.CLEAR, fill: AZ, color: 'auto' }
        : (shade ? { type: ShadingType.CLEAR, fill: shade, color: 'auto' } : undefined)),
      children: [p(c, {
        b: isH || (i === 0 && opts.boldFirst),
        color: isH ? 'FFFFFF' : '000000',
        align: isH ? AlignmentType.CENTER
          : (opts.rightCols && opts.rightCols.includes(i) ? AlignmentType.RIGHT : AlignmentType.LEFT),
        size: 22, after: 0
      })]
    }))
  });
  return new Table({
    columnWidths: cols, width: { size: W, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: '8496B0' },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: '8496B0' },
      left: { style: BorderStyle.SINGLE, size: 4, color: '8496B0' },
      right: { style: BorderStyle.SINGLE, size: 4, color: '8496B0' },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: 'B4C6E7' },
      insideVertical: { style: BorderStyle.SINGLE, size: 2, color: 'B4C6E7' }
    },
    rows: [...(opts.noHeader ? [] : [mk(header, true)]),
      ...rows.map(r => Array.isArray(r) ? mk(r) : mk(r.c, false, r.shade))]
  });
}

const sp = (n) => new Paragraph({ spacing: { after: n || 120 }, children: [] });
const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

function build(children, { cabecalho, saida }) {
  const doc = new Document({
    numbering: {
      config: [{
        reference: 'bul',
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: '\u2022',
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: convertInchesToTwip(0.3), hanging: convertInchesToTwip(0.18) } } }
        }]
      }]
    },
    styles: { default: { document: { run: { font: 'Calibri', size: 24 } } } },
    sections: [{
      properties: { page: { margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
      headers: {
        default: new Header({
          children: [new Paragraph({
            alignment: AlignmentType.RIGHT,
            border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF', space: 4 } },
            children: [t(cabecalho, { size: 16, color: '808080' })]
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ children: ['Página ', PageNumber.CURRENT, ' de ', PageNumber.TOTAL_PAGES],
              size: 16, color: '808080', font: 'Calibri' })]
          })]
        })
      },
      children
    }]
  });
  return Packer.toBuffer(doc).then(b => { fs.writeFileSync(saida, b); return saida; });
}

module.exports = {
  W, AZ, VERDE, VERM, AMB, CINZA, CINZA_ESC, SOMBRA_VERDE, SOMBRA_VERM, SOMBRA_AMB,
  t, p, titulo, subtitulo, h1, h2, bul, quote, box, resumo, destaque, tag, q, tabela, sp, pageBreak, build
};
