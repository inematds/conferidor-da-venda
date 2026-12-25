# Conferidor da venda: el truco de la tablet, qué es verdad y dónde está el riesgo

[![Conferidor da venda](guia/assets/banner-es.jpg)](https://inematds.github.io/conferidor-da-venda/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## 📖 Guía de uso

Guía completa (landing + paso a paso): **https://inematds.github.io/conferidor-da-venda/guia/es/**

Conferidor en el navegador: **https://inematds.github.io/conferidor-da-venda/conferidor/**

## Qué es

Un video promete cambiar el 18% de ICMS, el impuesto estatal brasileño sobre la venta, por 1,4% con solo registrar la venta en la tablet. Si el cliente sale de la tienda con el producto, no es así. Este kit sirve para el dueño de una tienda: respondes cinco preguntas y ves si la venta es interna (el producto circula en un solo Estado), interestatal (cruza el límite entre Estados) o si depende. Recibes también las preguntas para el contador y el enlace de la regla. Solo necesitas un navegador.

El conferidor responde en portugués: las preguntas y las respuestas aparecen en ese idioma en la pantalla, y el resultado es INTERNA (interna), INTERESTADUAL (interestatal) o DEPENDE (depende).

**No es consultoría.** El kit no calcula el impuesto de tu empresa. La palabra final es del contador.

## Pídeselo a tu IA

```
Lee el repositorio https://github.com/inematds/conferidor-da-venda (el README y el archivo conferidor/regra.js). Explícame en lenguaje simple la diferencia entre venta interna e interestatal. No instales ni cambies nada antes de que yo diga que sí. Después pregúntame, de una en una: dónde compró el cliente, de qué Estado salió el producto, cómo lo recibió, de qué Estado es la factura y quién compró. Con las respuestas, di cuál es el resultado de la regla del kit, muestra el enlace de la fuente y escribe el mensaje que le envío a mi contador. No digas que una operación está permitida ni calcules mi impuesto: eso le corresponde al contador.
```

## Cuánto cuesta

El conferidor es gratis, y no hay cobro por uso. Solo necesitas un navegador. No usa IA ni ningún servicio de pago. Si quieres que tu IA explique el resultado, ella trabaja con la suscripción que ya tengas, y eso es opcional. La conversación con el contador corre por tu cuenta.

## Qué incluye el kit

Este kit sirve para que descubras si una venta es interna o interestatal y llegues al contador con las preguntas correctas. Para eso, recibes:

**Las piezas principales**

- **[Conferidor da venda](conferidor/index.html)**: cinco preguntas en la pantalla y la respuesta al instante, con el motivo y el aviso cuando la factura no coincide con el camino del producto.
- **[Preguntas para el contador](conferidor/regra.js)**: la lista cambia según el caso que describiste.
- **[Cuenta de ejemplo](conferidor/index.html)**: muestra de dónde sale el 1,4% y lo que falta sumar, con producto nacional e importado.

**Lo que viene además**

- **[Enlaces de las reglas](conferidor/regra.js)**: cada respuesta señala la página oficial en la que se apoya.
- **[Versión para la terminal](confere.js)**: la misma regla, para quien prefiere escribir o conectarla a otro programa.
- **[Pruebas de la regla](tests/regra.test.js)**: 14 verificaciones automáticas, entre ellas el caso de la tablet.

---

## Instalación técnica

Para usarlo en el navegador no hay nada que instalar. Para la terminal y las pruebas, Node.js 18 o más reciente (probado en Linux). Sin dependencias.

```bash
git clone https://github.com/inematds/conferidor-da-venda && cd conferidor-da-venda
node --test tests/regra.test.js
node confere.js --compra loja --saida SP --entrega mao --nota SC
node confere.js --exemplo
```

| opción | valores | qué es |
|---|---|---|
| `--compra` | `loja`, `internet` | dónde compró el cliente (el teléfono cuenta como `internet`) |
| `--saida` | sigla del Estado | dónde estaba el producto cuando salió hacia el cliente |
| `--entrega` | `mao` o sigla | se lo llevó en la mano, o Estado donde fue entregado |
| `--nota` | sigla del Estado | Estado de la empresa que emitió la factura |
| `--comprador` | `final`, `empresa` | consumidor final o empresa que paga ICMS |

## La regla

| situación | respuesta |
|---|---|
| se lo llevó en la mano, o salió y fue entregado en el mismo Estado | INTERNA (con aviso si la factura es de otro Estado) |
| compra a distancia, factura del Estado de salida, entrega en otro Estado | INTERESTADUAL |
| compra en la tienda con entrega proveniente de otro Estado | DEPENDE |
| factura de un Estado y producto que sale de otro hacia un tercero | DEPENDE |
| el comprador es una empresa que paga ICMS | DEPENDE |

## La cuenta de ejemplo

De Santa Catarina a un consumidor final en São Paulo, con el beneficio catarinense y un producto con 18% en São Paulo:

| producto | alícuota entre Estados | queda en SC | fondos de SC | DIFAL (diferencia de alícuota que va al Estado de destino) para SP | suma |
|---|---|---|---|---|---|
| importado | 4% | 1% | 0,4% | 14% | 15,4% |
| nacional | 12% | 2% | 0,4% | 6% | 8,4% |

Cuenta simplificada nuestra. Ignora la base de cálculo, el fondo de pobreza, el flete y el régimen de la empresa. Quien usa el beneficio renuncia a los créditos de las compras. La alícuota de 18% tampoco es lo que la tienda desembolsa: en el régimen normal descuenta el impuesto de las compras.

## El proceso, de principio a fin

1. ⚙️ Probar que funciona: `node --test tests/regra.test.js` (14 pruebas)
2. 🧠 Describir una venta en el conferidor o con `node confere.js …`
3. 🧠 Leer el motivo, abrir la fuente y llevar las preguntas al contador
4. 🧠 ¿Cambió la regla? Editar `conferidor/regra.js` (la página, la terminal y las pruebas usan ese archivo), después `tests/regra.test.js`
5. ⚙️ Publicar: commit + push (GitHub Pages sirve la página y la guía)

## Fuentes (leídas el 24/12/2026)

- Fazenda de SP (la Hacienda del Estado): [Resposta à Consulta 26354/2022](https://legislacao.fazenda.sp.gov.br/Paginas/RC26354_2022.aspx), [28173/2023](https://legislacao.fazenda.sp.gov.br/Paginas/RC28173_2023.aspx) y [alícuotas, art. 52](https://legislacao.fazenda.sp.gov.br/Paginas/art052.aspx)
- Fazenda de SC: [Regulamento do ICMS, Anexo 2, art. 21, XV e § 30](https://legislacao.sef.sc.gov.br/html/regulamentos/icms/ricms_01_02.htm); Consulta COPAT 26/2020, [leída en copia](https://www.legisweb.com.br/legislacao/?id=395686)
- [Lei Complementar 190/2022](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp190.htm) (DIFAL)

## Límites

- Solo trata de la venta a consumidor final. No calcula impuesto ni multa.
- El criterio del camino del producto fue leído en la Fazenda de São Paulo. En otro Estado, confírmalo con el contador.
- No cubre la reforma tributaria (IBS y CBS). La ley cambia: revisa la fecha de las fuentes.
- Sin `PLAYBOOK.md`: es una página con una sola regla, y este README basta para rehacerla.
