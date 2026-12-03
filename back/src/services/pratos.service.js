import AppError from '../utils/AppError.js'
import normalizar from '../utils/normalizar.js'
import * as pratosModel from '../models/pratos.model.js'
import * as categoriasModel from '../models/categorias.model.js'

// remove campos internos e anexa { id, nome } da categoria
function formatar(prato, categoria) {
  const { excluidoEm, ...resto } = prato
  return { ...resto, categoria: categoria ? { id: categoria.id, nome: categoria.nome } : null }
}

async function exigirCategoria(categoriaId) {
  const categoria = await categoriasModel.buscarPorId(categoriaId)
  if (!categoria) {
    throw new AppError(400, 'Dados inválidos.', [
      { campo: 'categoriaId', mensagem: 'A categoria informada não existe.' },
    ])
  }
  return categoria
}

async function obterPrato(id) {
  const prato = await pratosModel.buscarPorId(id)
  if (!prato) throw new AppError(404, 'Prato não encontrado.')
  return prato
}

export async function listar({ categoriaId, busca, disponivel } = {}) {
  const [pratos, categorias] = await Promise.all([pratosModel.listar(), categoriasModel.listar()])
  const termo = busca ? normalizar(busca) : null

  return pratos
    .filter((p) => categoriaId === undefined || p.categoriaId === categoriaId)
    .filter((p) => disponivel === undefined || p.disponivel === disponivel)
    .filter((p) => !termo || normalizar(`${p.nome} ${p.descricao ?? ''}`).includes(termo))
    .map((p) => formatar(p, categorias.find((c) => c.id === p.categoriaId)))
}

export async function obter(id) {
  const prato = await obterPrato(id)
  return formatar(prato, await categoriasModel.buscarPorId(prato.categoriaId))
}

export async function criar(dados) {
  const categoria = await exigirCategoria(dados.categoriaId)
  const prato = await pratosModel.criar({ disponivel: true, ...dados })
  return formatar(prato, categoria)
}

export async function atualizar(id, dados) {
  await obterPrato(id)
  const categoria = await exigirCategoria(dados.categoriaId)
  return formatar(await pratosModel.atualizar(id, dados), categoria)
}

export async function alterarDisponibilidade(id, { disponivel }) {
  await obterPrato(id)
  const prato = await pratosModel.atualizar(id, { disponivel })
  return formatar(prato, await categoriasModel.buscarPorId(prato.categoriaId))
}

export async function remover(id) {
  const removido = await pratosModel.remover(id)
  if (!removido) throw new AppError(404, 'Prato não encontrado.')
}