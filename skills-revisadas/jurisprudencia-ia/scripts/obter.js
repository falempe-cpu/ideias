// Jurisprudência.ia — devolve, na íntegra e sem alteração, os resultados
// escolhidos depois de uma busca em MODO "triagem" (scripts/buscar.js).
//
// COMO USAR: na MESMA aba em que buscar.js rodou, copiar este arquivo para o
// parâmetro `text` da javascript_tool e preencher CHAVES com as chaves
// ("TRIBUNAL:id") dos resultados escolhidos. Se a aba foi recarregada ou
// fechada, o cache se perde: rode buscar.js de novo em MODO "completo".

const CHAVES = ["TSE:7851"];

const cache = window.__JIA || {};
({
  encontrados: CHAVES.filter((c) => cache[c]).map((c) => cache[c]),
  nao_encontrados: CHAVES.filter((c) => !cache[c]),
  aviso: Object.keys(cache).length === 0
    ? "Cache vazio nesta aba: rode scripts/buscar.js novamente (MODO \"completo\")."
    : null,
});
