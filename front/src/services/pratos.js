// src/services/pratos.js
import { apiGet, apiPost, apiPut, apiPatch, apiDelete } from './api'

export function listarPratos({ categoriaId, busca, page, limit, sort } = {}, options) {
  const params = new URLSearchParams()
  if (categoriaId) params.set('categoriaId', categoriaId)
  if (busca?.trim()) params.set('busca', busca.trim())
  if (page) params.set('page', page)
  if (limit) params.set('limit', limit)
  if (sort) params.set('sort', sort)
  const query = params.toString()
  return apiGet(`/pratos${query ? `?${query}` : ''}`, options)
}

export const criarPrato = (dados) => apiPost('/pratos', dados)
export const atualizarPrato = (id, dados) => apiPut(`/pratos/${id}`, dados)
export const alterarDisponibilidade = (id, disponivel) =>
  apiPatch(`/pratos/${id}/disponibilidade`, { disponivel })
export const excluirPrato = (id) => apiDelete(`/pratos/${id}`)