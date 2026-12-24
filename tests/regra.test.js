const test = require('node:test'); const assert = require('node:assert');
const { execFileSync, spawnSync } = require('node:child_process'); const path = require('node:path'); const fs = require('node:fs');
const { conferir, exemplo, UFS } = require('../conferidor/regra.js');
const raiz = path.join(__dirname, '..');
const v = (o) => conferir({ compra: 'loja', saida: 'SP', entrega: 'mao', nota: 'SP', comprador: 'final', ...o });

test('levou na mão: interna, sem alerta', () => { const r = v({}); assert.equal(r.resultado, 'INTERNA'); assert.equal(r.alerta, null); });
test('o caso do tablet: levou na mão com nota de SC continua interna e alerta', () => {
  const r = v({ nota: 'SC' }); assert.equal(r.resultado, 'INTERNA'); assert.match(r.alerta, /risco de autuação/); });
test('internet dentro do mesmo Estado: interna', () => assert.equal(v({ compra: 'internet', entrega: 'SP' }).resultado, 'INTERNA'));
test('internet de SC para SP: interestadual, com DIFAL e perguntas do TTD', () => {
  const r = v({ compra: 'internet', saida: 'SC', nota: 'SC', entrega: 'SP' });
  assert.equal(r.resultado, 'INTERESTADUAL'); assert.match(r.porque, /DIFAL/); assert.ok(r.perguntas.some((p) => /TTD 478/.test(p))); });
test('internet de MG para BA não fala de TTD 478', () => {
  const r = v({ compra: 'internet', saida: 'MG', nota: 'MG', entrega: 'BA' });
  assert.equal(r.resultado, 'INTERESTADUAL'); assert.ok(!r.perguntas.some((p) => /TTD/.test(p))); });
test('compra na loja com entrega de outro Estado: depende', () => assert.equal(v({ saida: 'SC', nota: 'SC', entrega: 'SP' }).resultado, 'DEPENDE'));
test('nota de um Estado e saída de outro: depende', () => assert.equal(v({ compra: 'internet', saida: 'PR', nota: 'SC', entrega: 'SP' }).resultado, 'DEPENDE'));
test('comprador empresa: depende', () => assert.equal(v({ comprador: 'empresa' }).resultado, 'DEPENDE'));
test('entrada errada dá erro', () => {
  assert.throws(() => v({ saida: 'XX' })); assert.throws(() => v({ entrega: 'sp' })); assert.throws(() => v({ compra: 'tablet' }));
  assert.throws(() => v({ comprador: 'x' })); assert.throws(() => v({ compra: 'internet' })); });
test('27 Estados', () => assert.equal(new Set(UFS).size, 27));
test('exemplo: nacional 2,4 + 6 = 8,4; importado 1,4 + 14 = 15,4', () => {
  assert.deepEqual(exemplo(12), { origem: 2, fundos: 0.4, sc: 2.4, difal: 6, total: 8.4 });
  assert.deepEqual(exemplo(4), { origem: 1, fundos: 0.4, sc: 1.4, difal: 14, total: 15.4 }); assert.throws(() => exemplo(18)); });
test('nenhuma resposta promete legalidade, e toda resposta tem fonte e pergunta', () => {
  for (const compra of ['loja', 'internet']) for (const saida of ['SP', 'SC']) for (const nota of ['SP', 'SC'])
    for (const entrega of ['mao', 'SP', 'SC']) for (const comprador of ['final', 'empresa']) {
      if (entrega === 'mao' && compra === 'internet') continue;
      const r = conferir({ compra, saida, nota, entrega, comprador });
      assert.doesNotMatch(JSON.stringify(r), /é legal|permitid|pode fazer|sem risco/i); assert.ok(r.fontes.length && r.perguntas.length); } });
test('terminal: caso do tablet, minúsculas e erro', () => {
  const s = execFileSync('node', [path.join(raiz, 'confere.js'), '--compra', 'loja', '--saida', 'sp', '--entrega', 'mao', '--nota', 'sc']).toString();
  assert.match(s, /^INTERNA/); assert.match(s, /ATENÇÃO/); assert.match(s, /Não é consultoria/);
  assert.equal(spawnSync('node', [path.join(raiz, 'confere.js'), '--saida', 'ZZ']).status, 2);
  assert.match(execFileSync('node', [path.join(raiz, 'confere.js'), '--exemplo']).toString(), /soma 8,4%[\s\S]*soma 15,4%/); });
test('a página usa a mesma regra e avisa que não é consultoria', () => {
  const h = fs.readFileSync(path.join(raiz, 'conferidor/index.html'), 'utf8'); assert.match(h, /src="regra\.js"/); assert.match(h, /não é consultoria/i); });
