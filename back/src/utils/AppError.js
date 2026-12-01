export default class AppError extends Error {
  constructor(status, mensagem, erros) {
    super(mensagem)
    this.status = status
    this.erros = erros
  }
}