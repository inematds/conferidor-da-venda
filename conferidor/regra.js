// Regra única do kit: a página, o terminal e os testes usam este arquivo.
// Só repete o que está nas fontes de FONTES. Não calcula o imposto da sua empresa e não é consultoria.
(function (raiz) {
  const UFS = 'AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');
  const FONTES = {
    rc26354: { nome: 'Fazenda de SP, Resposta à Consulta 26354/2022', url: 'https://legislacao.fazenda.sp.gov.br/Paginas/RC26354_2022.aspx' },
    rc28173: { nome: 'Fazenda de SP, Resposta à Consulta 28173/2023', url: 'https://legislacao.fazenda.sp.gov.br/Paginas/RC28173_2023.aspx' },
    lc190: { nome: 'Lei Complementar 190/2022', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp190.htm' },
    sc: { nome: 'Regulamento do ICMS de SC, Anexo 2, art. 21, XV e § 30', url: 'https://legislacao.sef.sc.gov.br/html/regulamentos/icms/ricms_01_02.htm' },
  };

  // v: { compra: 'loja'|'internet', saida: UF, entrega: 'mao'|UF, nota: UF, comprador: 'final'|'empresa' }
  // saida = Estado onde o produto está quando sai para o cliente.
  function conferir(v) {
    for (const c of ['saida', 'nota']) if (!UFS.includes(v[c])) throw new Error(`Estado inválido em "${c}": ${v[c]}`);
    if (v.entrega !== 'mao' && !UFS.includes(v.entrega)) throw new Error(`Estado inválido em "entrega": ${v.entrega}`);
    if (!['loja', 'internet'].includes(v.compra)) throw new Error(`Compra inválida: ${v.compra}`);
    if (!['final', 'empresa'].includes(v.comprador)) throw new Error(`Comprador inválido: ${v.comprador}`);
    if (v.entrega === 'mao' && v.compra !== 'loja') throw new Error('Levar na mão só combina com compra na loja');

    if (v.comprador === 'empresa') return monta('DEPENDE', 'Quem compra é empresa que paga ICMS',
      'Para quem é contribuinte do ICMS a regra muda, até quando ele mesmo retira o produto. Este conferidor só trata de consumidor final.',
      ['O comprador é contribuinte do ICMS?', 'Como provo para onde a mercadoria foi?'], ['rc28173']);

    const destino = v.entrega === 'mao' ? v.saida : v.entrega;
    const notaDeFora = v.nota !== v.saida;
    if (destino === v.saida) return monta('INTERNA', `O produto não saiu de ${v.saida}`,
      (v.entrega === 'mao' ? 'O cliente saiu da loja com o produto. ' : 'O produto saiu e foi entregue no mesmo Estado. ') +
      'Para a Fazenda de São Paulo, o que decide é por onde a mercadoria passa, não quem emite a nota nem o aparelho da venda.',
      ['Minha nota está saindo como venda interna?', `Qual é a alíquota deste produto em ${v.saida}?`],
      v.entrega === 'mao' ? ['rc26354', 'rc28173'] : ['rc26354'],
      notaDeFora ? `A nota é de ${v.nota}, mas o produto circulou só em ${v.saida}. Leve este caso ao contador antes de continuar: há risco de autuação.` : null);

    if (notaDeFora) return monta('DEPENDE', `O produto sai de ${v.saida} e a nota é de ${v.nota}`,
      'Nota de um Estado e mercadoria saindo de outro é operação que precisa de análise. Não dá para responder só com estas perguntas.',
      ['Por que a nota não sai do Estado onde está o estoque?', 'Que documentos amparam essa entrega?'], ['rc26354']);

    if (v.compra === 'loja') return monta('DEPENDE', `Compra na loja, entrega saindo de ${v.saida} para ${destino}`,
      'O produto cruza a divisa, mas a compra foi presencial. Depende de como a operação acontece de verdade. É caso de contador.',
      ['A venda foi feita pela loja ou pelo site?', 'O estoque e o envio são mesmo do outro Estado?', 'O benefício que usamos aceita compra presencial?'], ['rc26354', 'sc']);

    return monta('INTERESTADUAL', `O produto sai de ${v.saida} e chega em ${destino}`,
      `Compra a distância e mercadoria que cruza a divisa. Além do imposto de ${v.saida}, a empresa que vende deve a diferença de alíquota (DIFAL) para ${destino}.`,
      [`Quem recolhe o DIFAL para ${destino}, e quando?`, 'Guardo o comprovante de envio e de entrega?']
        .concat(v.saida === 'SC' ? ['Tenho o registro do TTD 478 e cumpro as condições dele?', 'Quanto perco ao abrir mão dos créditos das compras?'] : []),
      v.saida === 'SC' ? ['rc26354', 'lc190', 'sc'] : ['rc26354', 'lc190']);
  }

  function monta(resultado, titulo, porque, perguntas, fontes, alerta) {
    return { resultado, titulo, porque, alerta: alerta || null, perguntas, fontes: fontes.map((f) => FONTES[f]) };
  }

  // Exemplo simplificado: SC -> consumidor final em SP, com o benefício do art. 21, XV (Anexo 2 do RICMS/SC).
  // Percentuais em pontos sobre o preço. Ignora base de cálculo, fundo de pobreza, frete, créditos e regime da empresa.
  const CREDITO = { 4: 75, 7: 71.43, 12: 83.33 };
  function exemplo(interestadual, internaDestino = 18, fundos = 0.4) {
    if (!(interestadual in CREDITO)) throw new Error('A alíquota entre Estados deste exemplo é 4, 7 ou 12');
    const r = (n) => Math.round(n * 10) / 10;
    const origem = r(interestadual * (1 - CREDITO[interestadual] / 100));
    const difal = r(internaDestino - interestadual);
    return { origem, fundos, sc: r(origem + fundos), difal, total: r(origem + fundos + difal) };
  }

  const api = { UFS, FONTES, conferir, exemplo };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else raiz.Regra = api;
})(typeof window !== 'undefined' ? window : globalThis);
