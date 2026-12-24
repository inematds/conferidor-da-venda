#!/usr/bin/env node
// Uso: node confere.js --compra loja --saida SP --entrega mao --nota SC   |   node confere.js --exemplo
const { conferir, exemplo } = require('./conferidor/regra.js');
const a = process.argv.slice(2);
const pega = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; };
const pc = (n) => String(n).replace('.', ',') + '%';
const AVISO = 'Não é consultoria: leve o resultado ao seu contador.';
if (a.includes('--exemplo')) {
  console.log('EXEMPLO SIMPLIFICADO: de SC para consumidor final em SP, produto com 18% em SP');
  for (const [nome, i] of [['Produto nacional', 12], ['Produto importado', 4]]) {
    const e = exemplo(i);
    console.log(`${nome}: SC ${pc(e.origem)} + fundos ${pc(e.fundos)} = ${pc(e.sc)} | DIFAL para SP ${pc(e.difal)} | soma ${pc(e.total)}`);
  }
  console.log('Ignora base de cálculo, fundo de pobreza, frete, créditos das compras e regime da empresa.\n' + AVISO);
} else if (!a.length || a.includes('--ajuda')) {
  console.log('node confere.js --compra loja|internet --saida UF --entrega mao|UF --nota UF [--comprador final|empresa]\nnode confere.js --exemplo');
} else {
  try {
    const up = (s) => (s === 'mao' ? s : String(s || '').toUpperCase());
    const saida = up(pega('saida'));
    const r = conferir({ compra: pega('compra', 'loja'), saida, entrega: up(pega('entrega', 'mao')), nota: up(pega('nota', saida)), comprador: pega('comprador', 'final') });
    console.log(`${r.resultado}: ${r.titulo}\n${r.porque}`);
    if (r.alerta) console.log('ATENÇÃO: ' + r.alerta);
    console.log('Pergunte ao contador:'); r.perguntas.forEach((p) => console.log(' - ' + p));
    console.log('Fontes:'); r.fontes.forEach((f) => console.log(` - ${f.nome}: ${f.url}`));
    console.log(AVISO);
  } catch (e) { console.error('Erro: ' + e.message); process.exit(2); }
}
