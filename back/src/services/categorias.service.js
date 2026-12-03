import AppError from '../utils/AppError.js'
import normalizar from '../utils/normalizar.js'
import * as categoriasModel from '../models/categorias.model.js'
import * as pratosModel from '../models/pratos.model.js'
import aplicarOrdenacao from '../utils/applySort.js'

async function garantirNomeUnico(nome, idAtual) {
  const existente = await categoriasModel.buscarPorNome(normalizar(nome), normalizar)
  if (existente && existente.id !== idAtual) {
    throw new AppError(409, 'Já existe uma categoria com esse nome.')
  }
}

export async function listar({ nome, page, limit, sort } = {}) {
  const pagina = Number(page) || 1
  const porPagina = Math.min(Number(limit) || 20, 100)
  const offset = (pagina - 1) * porPagina

  const todas = await categoriasModel.listar()
  
  const filtradas = todas.filter((c) => !nome || normalizar(c.nome).includes(normalizar(nome)))

  const ordenadas = aplicarOrdenacao(filtradas, sort)

  const data = ordenadas.slice(offset, offset + porPagina)

  return {
    data,
    meta: {
      total: filtradas.length,
      page: pagina,
      limit: porPagina,
      totalPages: Math.ceil(filtradas.length / porPagina),
    },
  }
}

export async function obter(id) {
  const categoria = await categoriasModel.buscarPorId(id)
  if (!categoria) throw new AppError(404, 'Categoria não encontrada.')
  return categoria
}

export async function criar(dados) {
  await garantirNomeUnico(dados.nome)
  return categoriasModel.criar(dados)
}

export async function atualizar(id, dados) {
  await obter(id) // 404 se não existir
  await garantirNomeUnico(dados.nome, id)
  return categoriasModel.atualizar(id, dados)
}

export async function remover(id) {
  await obter(id)
  if (await pratosModel.existeComCategoria(id)) {
    throw new AppError(409, 'Não é possível excluir: há pratos vinculados a esta categoria.')
  }
  await categoriasModel.remover(id)
}