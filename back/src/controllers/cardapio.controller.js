import * as service from '../services/cardapio.service.js'
import asyncHandler from '../utils/asyncHandler.js'

export const obter = asyncHandler(async (req, res) => res.json(await service.montar()))