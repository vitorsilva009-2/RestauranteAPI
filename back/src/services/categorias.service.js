import AppError from '../utils/AppError.js'
import normalizar from '../utils/normalizar.js'
import * as categoriasModel from '../models/categorias.model.js'
import * as pratosModel from '../models/pratos.model.js'

async function garantirNomeUnico(nome, idAtual) {
  const existente = await categoriasModel.buscarPorNome(normalizar(nome), normalizar)
  if (existente && existente.id !== idAtual) {
    throw new AppError(409, 'Já existe uma categoria com esse nome.')
  }
}

export const listar = () => categoriasModel.listar()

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