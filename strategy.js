class Pagamento {
  constructor(estrategia) {
    this.estrategia = estrategia;
  }
  pagar(valor) {
    return this.estrategia(valor);
  }
}

const cartao = (valor) => ` Cartão: R$ ${valor}`;
const paypal = (valor) => ` PayPal: R$ ${valor}`;
const boleto = (valor) => ` Boleto: R$ ${valor}`;
const pix = (valor) => ` Pix: R$ ${valor}`;

module.exports = { Pagamento, cartao, paypal, boleto, pix };