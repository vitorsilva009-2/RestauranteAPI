
export const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api'

export class ApiError extends Error {
  constructor(status, statusText, data = null) {
    super(statusText || `Erro HTTP ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.statusText = statusText
    this.data = data
  }
}

export async function requisicao(endpoint, options = {}) {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(options.headers || {}),
  }

  const resp = await fetch(url, { ...options, headers })

  // fetch NÃO rejeita em 4xx/5xx: verificamos response.ok
  if (!resp.ok) {
    let errorData = null
    try {
      errorData = await resp.json()
    } catch {
      errorData = null
    }
    throw new ApiError(resp.status, resp.statusText, errorData)
  }

  if (resp.status === 204) return null

  const text = await resp.text()
  return text ? JSON.parse(text) : null
}

export const apiGet = (endpoint, options = {}) =>
  requisicao(endpoint, { ...options, method: 'GET' })

export const apiPost = (endpoint, body, options = {}) =>
  requisicao(endpoint, { ...options, method: 'POST', body: JSON.stringify(body) })

export const apiPut = (endpoint, body, options = {}) =>
  requisicao(endpoint, { ...options, method: 'PUT', body: JSON.stringify(body) })

export const apiPatch = (endpoint, body, options = {}) =>
  requisicao(endpoint, { ...options, method: 'PATCH', body: JSON.stringify(body) })

export const apiDelete = (endpoint, options = {}) =>
  requisicao(endpoint, { ...options, method: 'DELETE' })

// ---------- helpers para a interface ----------

// texto amigável para mostrar ao usuário (RNF08)
export function mensagemDeErro(err) {
  if (err instanceof ApiError) {
    return err.data?.mensagem ?? `Erro ${err.status} ao processar a requisição.`
  }
  if (err instanceof TypeError) {
    // "Failed to fetch": API fora do ar ou sem conexão
    return 'Não foi possível conectar ao servidor. Verifique se a API está rodando.'
  }
  return 'Ocorreu um erro inesperado.'
}

// [{ campo, mensagem }] -> { campo: mensagem }
export function errosPorCampo(err) {
  const lista = err instanceof ApiError ? err.data?.erros ?? [] : []
  return Object.fromEntries(lista.map((e) => [e.campo, e.mensagem]))
}