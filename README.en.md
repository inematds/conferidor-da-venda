# Conferidor da venda: the tablet trick, what's true and where the risk is

[![Conferidor da venda](guia/assets/banner-en.jpg)](https://inematds.github.io/conferidor-da-venda/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## 📖 User guide

Full guide (landing page + step by step): **https://inematds.github.io/conferidor-da-venda/guia/en/**

Conferidor in the browser: **https://inematds.github.io/conferidor-da-venda/conferidor/**

## What it is

A video promises to swap 18% ICMS, Brazil's state tax on sales, for 1.4% just by recording the sale on a tablet. If the customer walks out of the store with the product, that's not how it works. This toolkit helps you if you own a store: you answer five questions and see whether the sale is INTERNA (in-state: the product moves within a single state), INTERESTADUAL (interstate: it crosses a state line) or DEPENDE (it depends). You also get the questions to ask your accountant and the link to the rule. All you need is a browser. The conferidor answers in Portuguese.

**This is not professional advice.** The kit does not calculate your company's tax. Your accountant has the final word.

## Ask your AI

```
Read the repository https://github.com/inematds/conferidor-da-venda (the README and the file conferidor/regra.js). Explain to me in plain language the difference between an in-state sale and an interstate sale. Do not install or change anything before I say yes. Then ask me, one at a time: where the customer bought, which state the product left from, how the customer received it, which state the invoice is from and who bought it. With the answers, tell me the result of the kit's rule, show the link to the source and write the message I will send to my accountant. Do not say that an operation is allowed and do not calculate my tax: that is up to the accountant.
```

## How much it costs

The conferidor is free, and there is no charge per use. All you need is a browser. It does not use AI or any paid service. If you want your AI to explain the result, it works through whatever subscription you already have, and that is optional. The conversation with your accountant is on you.

## What's in the kit

This toolkit helps you find out whether a sale is in-state or interstate and get to your accountant with the right questions. For that, you get:

**The main pieces**

- **[Conferidor da venda](conferidor/index.html)**: five questions on screen and the answer right away, with the reason and a warning when the invoice does not match the product's path.
- **[Questions for the accountant](conferidor/regra.js)**: the list changes according to the case you described.
- **[Example calculation](conferidor/index.html)**: shows where the 1.4% comes from and what still has to be added, for domestic and imported products.

**What comes with it**

- **[Links to the rules](conferidor/regra.js)**: each answer points to the official page it relies on.
- **[Terminal version](confere.js)**: the same rule, for those who prefer to type or connect it to another program.
- **[Rule tests](tests/regra.test.js)**: 14 automated checks, including the tablet case.

---

## Technical installation

To use it in the browser, there is nothing to install. For the terminal and the tests, Node.js 18 or newer (tested on Linux). No dependencies.

```bash
git clone https://github.com/inematds/conferidor-da-venda && cd conferidor-da-venda
node --test tests/regra.test.js
node confere.js --compra loja --saida SP --entrega mao --nota SC
node confere.js --exemplo
```

| option | values | what it is |
|---|---|---|
| `--compra` | `loja`, `internet` | where the customer bought: in the store (`loja`) or online (phone counts as `internet`) |
| `--saida` | state abbreviation | where the product was when it left for the customer |
| `--entrega` | `mao` or state abbreviation | carried out by hand (`mao`), or the state where it was delivered |
| `--nota` | state abbreviation | state of the company that issued the invoice |
| `--comprador` | `final`, `empresa` | end consumer (`final`) or a company that pays ICMS (`empresa`) |

## The rule

| situation | answer |
|---|---|
| carried out by hand, or shipped and delivered within the same state | INTERNA (with a warning if the invoice is from another state) |
| remote purchase, invoice from the state of departure, delivery in another state | INTERESTADUAL |
| in-store purchase with delivery coming from another state | DEPENDE |
| invoice from one state and product leaving from another to a third | DEPENDE |
| buyer is a company that pays ICMS | DEPENDE |

## The example calculation

From Santa Catarina to an end consumer in São Paulo, with the Santa Catarina tax benefit and a product taxed at 18% in São Paulo:

| product | interstate rate | stays in SC | SC funds | DIFAL (the rate difference owed to the destination state) to SP | total |
|---|---|---|---|---|---|
| imported | 4% | 1% | 0.4% | 14% | 15.4% |
| domestic | 12% | 2% | 0.4% | 6% | 8.4% |

This is our own simplified calculation. It ignores the tax base, the poverty fund surcharge, shipping and the company's tax regime. Whoever uses the benefit gives up the credits from their purchases. The 18% rate is also not what the store actually pays out: under the standard regime it deducts the tax paid on its purchases.

## The process, from start to finish

1. ⚙️ Prove it works: `node --test tests/regra.test.js` (14 tests)
2. 🧠 Describe a sale in the conferidor or with `node confere.js …`
3. 🧠 Read the reason, open the source and take the questions to your accountant
4. 🧠 Did the rule change? Edit `conferidor/regra.js` (the page, the terminal and the tests use this file), then `tests/regra.test.js`
5. ⚙️ Publish: commit + push (GitHub Pages serves the page and the guide)

## Sources (read on December 24, 2026)

- São Paulo tax authority (Fazenda de SP): [Resposta à Consulta 26354/2022](https://legislacao.fazenda.sp.gov.br/Paginas/RC26354_2022.aspx), [28173/2023](https://legislacao.fazenda.sp.gov.br/Paginas/RC28173_2023.aspx) and [tax rates, art. 52](https://legislacao.fazenda.sp.gov.br/Paginas/art052.aspx)
- Santa Catarina tax authority (Fazenda de SC): [Regulamento do ICMS, Anexo 2, art. 21, XV and § 30](https://legislacao.sef.sc.gov.br/html/regulamentos/icms/ricms_01_02.htm); Consulta COPAT 26/2020, [read from a copy](https://www.legisweb.com.br/legislacao/?id=395686)
- [Lei Complementar 190/2022](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp190.htm) (DIFAL)

## Limits

- It only covers sales to end consumers. It does not calculate tax or fines.
- The product-path criterion was read from the São Paulo tax authority. In another state, confirm with your accountant.
- It does not cover the tax reform (IBS and CBS). Laws change: check the date of the sources.
- No `PLAYBOOK.md`: it is a page with a single rule, and this README is enough to rebuild it.
