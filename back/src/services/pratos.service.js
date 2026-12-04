import AppError from '../utils/AppError.js'
import normalizar from '../utils/normalizar.js'
import * as pratosModel from '../models/pratos.model.js'
import * as categoriasModel from '../models/categorias.model.js'
import aplicarOrdenacao from '../utils/applySort.js'

const plain = (doc) => (doc?.toJSON ? doc.toJSON() : doc)

// remove campos internos e anexa { id, nome } da categoria
function formatar(doc, categoria) {
  const { excluidoEm, ...resto } = plain(doc)
  const cat = plain(categoria)
  return { ...resto, categoria: cat ? { id: cat.id, nome: cat.nome } : null }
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

export async function listar({ categoriaId, busca, disponivel, page, limit, sort } = {}) {
  const pagina = Number(page) || 1
  const porPagina = Math.min(Number(limit) || 20, 100)
  const offset = (pagina - 1) * porPagina

  const [pratosDocs, categoriasDocs] = await Promise.all([
    pratosModel.listar(),
    categoriasModel.listar(),
  ])
  const pratos = pratosDocs.map(plain)
  const categorias = categoriasDocs.map(plain)
  const termo = busca ? normalizar(busca) : null

  const filtrados = pratos
    .filter((p) => categoriaId === undefined || String(p.categoriaId) === String(categoriaId))
    .filter((p) => disponivel === undefined || p.disponivel === disponivel)
    .filter((p) => !termo || normalizar(`${p.nome} ${p.descricao ?? ''}`).includes(termo))
    .map((p) => formatar(p, categorias.find((c) => String(c.id) === String(p.categoriaId))))

  // restante (ordenar, paginar, meta) permanece igual

  // 2) ORDENAR
  const ordenados = aplicarOrdenacao(filtrados, sort)

  // 3) PAGINAR
  const data = ordenados.slice(offset, offset + porPagina)

  return {
    data,
    meta: {
      total: filtrados.length,                           
      page: pagina,
      limit: porPagina,
      totalPages: Math.ceil(filtrados.length / porPagina),
    },
  }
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