class Assunto {
  constructor() {
    this.observadores = [];
  }
  inscrever(observador) {
    this.observadores.push(observador);
    console.log('Novo observador inscrito');
  }
  notificar(dados) {
    console.log(`Notificando ${this.observadores.length} observadores...`);
    this.observadores.forEach(obs => obs(dados));
  }
}

class Observador {
  constructor(nome) {
    this.nome = nome;
  }
  atualizar(dados) {
    console.log(` ${this.nome} recebeu: ${dados}`);
    return `${this.nome} recebeu: ${dados}`;
  }
}

module.exports = { Assunto, Observador };