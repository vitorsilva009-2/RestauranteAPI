import * as pratosModel from '../models/pratos.model.js'
import * as categoriasModel from '../models/categorias.model.js'

export async function montar() {
  const [categorias, pratos] = await Promise.all([categoriasModel.listar(), pratosModel.listar()])

  return categorias
    .map((c) => ({
      ...c,
      pratos: pratos
        .filter((p) => p.categoriaId === c.id && p.disponivel)
        .map(({ id, nome, descricao, preco }) => ({ id, nome, descricao, preco })),
    }))
    .filter((c) => c.pratos.length > 0) // esconde categorias sem pratos disponíveis
}