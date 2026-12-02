import AppError from '../utils/AppError.js'

export default (schema, origem = 'body') => (req, res, next) => {
  const resultado = schema.safeParse(req[origem] ?? {})
  if (!resultado.success) {
    const erros = resultado.error.issues.map((i) => ({
      campo: i.path.join('.'),
      mensagem: i.message,
    }))
    return next(new AppError(400, 'Dados inválidos.', erros))
  }
  req.valido = { ...req.valido, [origem]: resultado.data }
  next()
}