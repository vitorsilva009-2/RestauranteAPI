// src/services/categorias.js
import { apiGet, apiPost, apiPut, apiDelete } from './api'

export const listarCategorias = (options) => apiGet('/categorias?limit=100', options)
export const criarCategoria = (dados) => apiPost('/categorias', dados)
export const atualizarCategoria = (id, dados) => apiPut(`/categorias/${id}`, dados)
export const excluirCategoria = (id) => apiDelete(`/categorias/${id}`)