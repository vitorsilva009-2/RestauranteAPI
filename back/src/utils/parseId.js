import AppError from './AppError.js'

export default (valor) => {
  const n = Number(valor)
  if (!Number.isInteger(n) || n <= 0) throw new AppError(400, 'Id inválido.')
  return n
}