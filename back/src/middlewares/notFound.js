import AppError from '../utils/AppError.js'

export default (req, res, next) => next(new AppError(404, 'Rota não encontrada.'))