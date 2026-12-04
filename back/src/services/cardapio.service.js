import * as pratosModel from '../models/pratos.model.js'
import * as categoriasModel from '../models/categorias.model.js'

const plain = (doc) => (doc?.toJSON ? doc.toJSON() : doc)

export async function montar() {
  const [categoriasDocs, pratosDocs] = await Promise.all([
    categoriasModel.listar(),
    pratosModel.listar(),
  ])

  const categorias = categoriasDocs.map(plain)
  const pratos = pratosDocs.map(plain).filter((p) => p.disponivel !== false)

  return categorias
    .map((c) => ({
      ...c,
      pratos: pratos
        .filter((p) => String(p.categoriaId) === String(c.id))
        .map(({ id, nome, descricao, preco }) => ({ id, nome, descricao, preco })),
    }))
    .filter((c) => c.pratos.length > 0) // esconde categorias sem pratos disponíveis
}