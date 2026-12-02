import * as service from '../services/pratos.service.js'
import asyncHandler from '../utils/asyncHandler.js'
import parseId from '../utils/parseId.js'

export const listar = asyncHandler(async (req, res) =>
  res.json(await service.listar(req.valido.query)))

export const obter = asyncHandler(async (req, res) =>
  res.json(await service.obter(parseId(req.params.id))))

export const criar = asyncHandler(async (req, res) =>
  res.status(201).json(await service.criar(req.valido.body)))

export const atualizar = asyncHandler(async (req, res) =>
  res.json(await service.atualizar(parseId(req.params.id), req.valido.body)))

export const alterarDisponibilidade = asyncHandler(async (req, res) =>
  res.json(await service.alterarDisponibilidade(parseId(req.params.id), req.valido.body)))

export const remover = asyncHandler(async (req, res) => {
  await service.remover(parseId(req.params.id))
  res.status(204).send()
})