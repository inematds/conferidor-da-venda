# Conferidor da venda: o truque do tablet, o que é verdade e onde está o risco

[![Conferidor da venda](guia/assets/banner.jpg)](https://inematds.github.io/conferidor-da-venda/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## 📖 Guia de uso

Guia completo (landing + passo a passo): **https://inematds.github.io/conferidor-da-venda/guia/**

Conferidor no navegador: **https://inematds.github.io/conferidor-da-venda/conferidor/**

## O que é

Um vídeo promete trocar 18% de ICMS, o imposto estadual sobre a venda, por 1,4% só registrando a venda no tablet. Se o cliente sai da loja com o produto, não é assim. Este kit serve para dono de loja: você responde cinco perguntas e vê se a venda é interna (o produto circula em um Estado só), interestadual (cruza a divisa) ou se depende. Recebe também as perguntas para o contador e o link da regra. Só precisa de um navegador.

**Não é consultoria.** O kit não calcula o imposto da sua empresa. A palavra final é do contador.

## Peça para a sua IA

```
Leia o repositório https://github.com/inematds/conferidor-da-venda (o README e o arquivo conferidor/regra.js). Me explique em linguagem simples a diferença entre venda interna e interestadual. Não instale nem mude nada antes do meu sim. Depois me pergunte, uma por vez: onde o cliente comprou, de que Estado o produto saiu, como ele recebeu, de que Estado é a nota e quem comprou. Com as respostas, diga qual é o resultado da regra do kit, mostre o link da fonte e escreva a mensagem que eu mando ao meu contador. Não diga que uma operação é permitida nem calcule o meu imposto: isso é com o contador.
```

## Quanto custa

O conferidor é grátis, e não há cobrança por uso. Você só precisa de um navegador. Ele não usa IA nem serviço pago. Se quiser que a sua IA explique o resultado, ela trabalha pela assinatura que você já tiver, e isso é opcional. A conversa com o contador é por sua conta.

## O que vem no kit

Este kit serve para você descobrir se uma venda é interna ou interestadual e chegar ao contador com as perguntas certas. Para isso, você recebe:

**As peças principais**

- **[Conferidor da venda](conferidor/index.html)**: cinco perguntas na tela e a resposta na hora, com o motivo e o aviso quando a nota não combina com o caminho do produto.
- **[Perguntas para o contador](conferidor/regra.js)**: a lista muda conforme o caso que você descreveu.
- **[Conta de exemplo](conferidor/index.html)**: mostra de onde sai o 1,4% e o que falta somar, com produto nacional e importado.

**O que vem junto**

- **[Links das regras](conferidor/regra.js)**: cada resposta aponta a página oficial em que se apoia.
- **[Versão para o terminal](confere.js)**: a mesma regra, para quem prefere digitar ou ligar a outro programa.
- **[Testes da regra](tests/regra.test.js)**: 14 conferências automáticas, entre elas o caso do tablet.

---

## Instalação técnica

Para usar no navegador não há o que instalar. Para o terminal e os testes, Node.js 18 ou mais novo (testado no Linux). Sem dependências.

```bash
git clone https://github.com/inematds/conferidor-da-venda && cd conferidor-da-venda
node --test tests/regra.test.js
node confere.js --compra loja --saida SP --entrega mao --nota SC
node confere.js --exemplo
```

| opção | valores | o que é |
|---|---|---|
| `--compra` | `loja`, `internet` | onde o cliente comprou (telefone conta como `internet`) |
| `--saida` | sigla do Estado | onde o produto estava quando saiu para o cliente |
| `--entrega` | `mao` ou sigla | levou na mão, ou Estado onde foi entregue |
| `--nota` | sigla do Estado | Estado da empresa que emitiu a nota |
| `--comprador` | `final`, `empresa` | consumidor final ou empresa que paga ICMS |

## A regra

| situação | resposta |
|---|---|
| levou na mão, ou saiu e foi entregue no mesmo Estado | INTERNA (com aviso se a nota é de outro Estado) |
| compra a distância, nota do Estado de saída, entrega em outro Estado | INTERESTADUAL |
| compra na loja com entrega vinda de outro Estado | DEPENDE |
| nota de um Estado e produto saindo de outro para um terceiro | DEPENDE |
| comprador é empresa que paga ICMS | DEPENDE |

## A conta de exemplo

De Santa Catarina para consumidor final em São Paulo, com o benefício catarinense e produto com 18% em São Paulo:

| produto | alíquota entre Estados | fica em SC | fundos de SC | DIFAL para SP | soma |
|---|---|---|---|---|---|
| importado | 4% | 1% | 0,4% | 14% | 15,4% |
| nacional | 12% | 2% | 0,4% | 6% | 8,4% |

Conta simplificada nossa. Ignora base de cálculo, fundo de pobreza, frete e regime da empresa. Quem usa o benefício abre mão dos créditos das compras. A alíquota de 18% também não é o que a loja desembolsa: no regime normal ela desconta o imposto das compras.

## O processo, do início ao fim

1. ⚙️ Provar que funciona: `node --test tests/regra.test.js` (14 testes)
2. 🧠 Descrever uma venda no conferidor ou com `node confere.js …`
3. 🧠 Ler o motivo, abrir a fonte e levar as perguntas ao contador
4. 🧠 A regra mudou? Editar `conferidor/regra.js` (a página, o terminal e os testes usam esse arquivo), depois `tests/regra.test.js`
5. ⚙️ Publicar: commit + push (o GitHub Pages serve a página e o guia)

## Fontes (lidas em 24/12/2026)

- Fazenda de SP: [Resposta à Consulta 26354/2022](https://legislacao.fazenda.sp.gov.br/Paginas/RC26354_2022.aspx), [28173/2023](https://legislacao.fazenda.sp.gov.br/Paginas/RC28173_2023.aspx) e [alíquotas, art. 52](https://legislacao.fazenda.sp.gov.br/Paginas/art052.aspx)
- Fazenda de SC: [Regulamento do ICMS, Anexo 2, art. 21, XV e § 30](https://legislacao.sef.sc.gov.br/html/regulamentos/icms/ricms_01_02.htm); Consulta COPAT 26/2020, [lida em cópia](https://www.legisweb.com.br/legislacao/?id=395686)
- [Lei Complementar 190/2022](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp190.htm) (DIFAL)

## Limites

- Só trata de venda para consumidor final. Não calcula imposto nem multa.
- O critério do caminho do produto foi lido na Fazenda de São Paulo. Em outro Estado, confirme com o contador.
- Não cobre a reforma tributária (IBS e CBS). Lei muda: confira a data das fontes.
- Sem `PLAYBOOK.md`: é uma página com uma regra só, e este README basta para refazer.
