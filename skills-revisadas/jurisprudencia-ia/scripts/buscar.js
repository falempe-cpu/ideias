// Jurisprudência.ia — script de busca automática no JurisprudênciaIA.
//
// COMO USAR: copiar este arquivo inteiro para o parâmetro `text` da ferramenta
// javascript_tool (built-in browser ou Claude in Chrome), com uma aba aberta em
// https://www.jurisprudenciaia.com.br/ . Editar APENAS o bloco CONFIGURAÇÃO.
// O script roda no contexto da própria página (mesma origem) e chama a API
// interna do site, sem cliques, sem login e sem tocar na interface.
//
// MODO "triagem"  → devolve metadados + início da ementa (ementa_inicio) de cada
//                   resultado e guarda o texto integral na aba (window.__JIA).
// MODO "completo" → devolve a ementa literal integral de cada resultado.
// Depois de uma triagem, use scripts/obter.js para trazer, na íntegra, só os
// resultados escolhidos (pelas chaves "TRIBUNAL:id_site").
//
// Cada pesquisa: { rotulo, tribunais: [siglas], texto, de?, ate?, limite? }
//   - tribunais: siglas de reference/tribunais.md (ex.: "tse", "trepb", "stj")
//   - texto: termos-chave ou frase descritiva (o site combina busca literal e
//     semântica automaticamente)
//   - de / ate: "AAAA" ou "AAAA-MM-DD" (opcionais)
//   - limite: julgados por tribunal (padrão 6, máximo 20)

// ===== CONFIGURAÇÃO =========================================================
const MODO = "triagem"; // "triagem" ou "completo"
const PESQUISAS = [
  {
    rotulo: "Pesquisa 1 — exemplo",
    tribunais: ["tse"],
    texto: "propaganda eleitoral antecipada pedido explícito de voto",
    de: null,
    ate: null,
    limite: 6,
  },
];
// ===== FIM DA CONFIGURAÇÃO — não editar daqui para baixo ====================

const EXTRAS = {
  stf: { include_rg: true, rg_limit: 3, sumulas_limit: 3, sumulas_vinc_limit: 3 },
  stj: { sumulas_limit: 3, repetitivos_limit: 3 },
  tst: { include_sumulas: true, sumulas_limit: 3, include_ojs: true, ojs_limit: 3, include_irrs: true, irrs_limit: 3 },
};
const LISTAS_JULGADOS = ["reranked_results", "results", "juris"];
const LISTAS_QUALIFICADAS = {
  sumulas_vinc: "Súmula Vinculante", sumulas: "Súmula", rg: "Repercussão Geral",
  repetitivos: "Recurso Repetitivo", iacs: "IAC", puil: "PUIL",
  irrs: "IRR", ojs: "Orientação Jurisprudencial",
};
const CAMPOS_TEXTO = [
  "texto_ementa", "ementa", "enunciado", "redacao_atual", "tese_firmada",
  "texto", "tese", "texto_tese", "titulo",
];
const TAM_INICIO = 450;

const dia = (v) => (typeof v === "string" && v.length >= 10 ? v.slice(0, 10) : v ?? null);

function primeiroTexto(o) {
  for (const c of CAMPOS_TEXTO) if (typeof o[c] === "string" && o[c].trim()) return { campo: c, valor: o[c] };
  return { campo: null, valor: null };
}

function normalizar(o, tribunal, tipo) {
  const t = primeiroTexto(o);
  const ficha = {
    chave: `${tribunal.toUpperCase()}:${o.id ?? o.numero_processo ?? o.numero ?? "?"}`,
    tribunal: tribunal.toUpperCase(),
    tipo,
    classe: o.classe_processual || o.sigla_classe || null,
    numero: o.numero_processo ?? o.numero ?? null,
    numero_cnj: o.numero_processo_cnj || null,
    relator: o.relator || null,
    orgao_julgador: o.orgao_julgador || null,
    data_julgamento: dia(o.data_julgamento),
    data_publicacao: dia(o.data_publicacao_extraida || o.data_publicacao),
    titulo: t.campo !== "titulo" && typeof o.titulo === "string" ? o.titulo : null,
    paradigma: o.numero_processo_paradigma || null,
    campo_do_texto: t.campo,
    ementa_literal: t.valor,
    link: o.link_pdf || o.link_consulta || o.url || o.link || null,
    link_acordao: o.link_acordao || null,
  };
  if (!t.valor) {
    // Formato desconhecido: devolver os campos de texto crus, sem alterar.
    ficha.campos_brutos = Object.fromEntries(
      Object.entries(o).filter(([k, v]) => typeof v === "string" && !/embedding|debug/i.test(k))
    );
  }
  return ficha;
}

async function buscarUm(tribunal, p) {
  const corpo = {
    query: p.texto,
    vector_mode: "auto",
    limit: Math.min(p.limite || 6, 20),
    ...(p.de ? { from: String(p.de) } : {}),
    ...(p.ate ? { to: String(p.ate) } : {}),
    ...(EXTRAS[tribunal] || {}),
  };
  try {
    const r = await fetch(`/api/tribunais/${encodeURIComponent(tribunal)}/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corpo),
    });
    if (r.status === 404) return { tribunal, erro: "sigla de tribunal não reconhecida pelo site (HTTP 404)" };
    if (!r.ok) return { tribunal, erro: `HTTP ${r.status}` };
    const j = await r.json();
    const vistos = new Set();
    const julgados = [];
    for (const lista of LISTAS_JULGADOS) {
      for (const o of Array.isArray(j[lista]) ? j[lista] : []) {
        const f = normalizar(o, tribunal, "Acórdão");
        if (vistos.has(f.chave)) continue;
        vistos.add(f.chave);
        julgados.push(f);
      }
    }
    const qualificados = [];
    for (const [lista, tipo] of Object.entries(LISTAS_QUALIFICADAS)) {
      for (const o of Array.isArray(j[lista]) ? j[lista] : []) qualificados.push(normalizar(o, tribunal, tipo));
    }
    return { tribunal, qualificados, julgados: julgados.slice(0, corpo.limit) };
  } catch (e) {
    return { tribunal, erro: String(e && e.message ? e.message : e) };
  }
}

window.__JIA = window.__JIA || {};
function paraSaida(f) {
  window.__JIA[f.chave] = f; // texto integral sempre guardado na aba
  if (MODO === "completo" || !f.ementa_literal) return f;
  const { ementa_literal, ...resto } = f;
  return {
    ...resto,
    ementa_inicio: ementa_literal.slice(0, TAM_INICIO),
    ementa_tamanho: ementa_literal.length,
    ementa_truncada_na_triagem: ementa_literal.length > TAM_INICIO,
  };
}

const saida = [];
for (const p of PESQUISAS) {
  const porTribunal = await Promise.all(
    (p.tribunais || []).map((t) => buscarUm(String(t).toLowerCase().replace(/[^a-z0-9]/g, ""), p))
  );
  for (const r of porTribunal) {
    if (r.julgados) r.julgados = r.julgados.map(paraSaida);
    if (r.qualificados) r.qualificados = r.qualificados.map(paraSaida);
  }
  saida.push({ rotulo: p.rotulo, texto: p.texto, periodo: [p.de || null, p.ate || null], resultados: porTribunal });
}
({
  fonte: "JurisprudênciaIA (" + location.origin + ")",
  modo: MODO,
  consultado_em: new Date().toISOString(),
  pesquisas: saida,
});
