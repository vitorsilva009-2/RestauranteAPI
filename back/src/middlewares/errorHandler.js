import AppError from '../utils/AppError.js'

export default (err, req, res, next) => {
  if (res.headersSent) return next(err)

  if (err instanceof AppError) {
    const corpo = { status: err.status, mensagem: err.message }
    if (err.erros) corpo.erros = err.erros
    return res.status(err.status).json(corpo)
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ status: 400, mensagem: 'JSON malformado.' })
  }
  console.error(err) // o detalhe fica só no log
  res.status(500).json({ status: 500, mensagem: 'Erro interno do servidor.' })
}