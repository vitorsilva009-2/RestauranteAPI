import mongoose from 'mongoose'
import AppError from './AppError.js'

export default function parseId(valor) {
  if (!mongoose.isValidObjectId(valor)) {
    throw new AppError(400, 'Identificador inválido.')
  }
  return String(valor)
}