
console.log('='.repeat(50));
console.log(' DESIGN PATTERNS - TESTE');
console.log('='.repeat(50));


console.log('\n1️ SINGLETON - Logger');
const logger = require('./singleton');
logger.registrar(' Aplicação iniciada');
logger.registrar(' Dados carregados');
logger.registrar(' Processo finalizado');
console.log('Logs:', logger.listarLogs());


console.log('\n2️ STRATEGY - Pagamento');
const { Pagamento, cartao, paypal, boleto, pix } = require('./strategy');

const pag1 = new Pagamento(cartao);
console.log(pag1.pagar(150.00));

const pag2 = new Pagamento(paypal);
console.log(pag2.pagar(89.90));

const pag3 = new Pagamento(boleto);
console.log(pag3.pagar(200.00));

const pag4 = new Pagamento(pix);
console.log(pag4.pagar(75.50));


console.log('\n3️ OBSERVER - Notificações');
const { Assunto, Observador } = require('./observer');

const assunto = new Assunto();
const obs1 = new Observador('João');
const obs2 = new Observador('Maria');
const obs3 = new Observador('Carlos');


assunto.inscrever((dados) => console.log(`📱 Callback 1: ${dados}`));
assunto.inscrever((dados) => console.log(`📱 Callback 2: ${dados}`));
assunto.inscrever(obs1.atualizar.bind(obs1));
assunto.inscrever(obs2.atualizar.bind(obs2));

assunto.notificar(' Nova mensagem no sistema!');
assunto.notificar(' Atualização disponível!');


console.log('\n4️ DECORATOR - Café');
const { Cafe, Leite, Chocolate, Canela, Chantilly } = require('./decorator');

let cafe1 = new Cafe();
cafe1 = new Leite(cafe1);
console.log(`${cafe1.descricao()} = R$ ${cafe1.custo().toFixed(2)}`);

let cafe2 = new Cafe();
cafe2 = new Chocolate(cafe2);
console.log(`${cafe2.descricao()} = R$ ${cafe2.custo().toFixed(2)}`);

let cafe3 = new Cafe();
cafe3 = new Leite(cafe3);
cafe3 = new Chocolate(cafe3);
cafe3 = new Canela(cafe3);
console.log(`${cafe3.descricao()} = R$ ${cafe3.custo().toFixed(2)}`);

let cafe4 = new Cafe();
cafe4 = new Leite(cafe4);
cafe4 = new Chantilly(cafe4);
console.log(`${cafe4.descricao()} = R$ ${cafe4.custo().toFixed(2)}`);

console.log('\n' + '='.repeat(50));
console.log(' TESTES CONCLUÍDOS');
console.log('='.repeat(50));