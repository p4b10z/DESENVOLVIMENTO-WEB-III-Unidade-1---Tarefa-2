class Logger {
  constructor() {
    if (Logger.instancia) return Logger.instancia;
    this.logs = [];
    Logger.instancia = this;
  }
  registrar(mensagem) {
    this.logs.push(mensagem);
    console.log(mensagem);
    return mensagem;
  }
  listarLogs() {
    return this.logs;
  }
}

const logger = new Logger();
Object.freeze(logger);

module.exports = logger;