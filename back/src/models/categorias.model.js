import { readCategorias, updateCategorias, nextId } from '../db.js'

export const listar = () => readCategorias()

export const buscarPorId = async (id) =>
  (await readCategorias()).find((c) => c.id === id)

export const buscarPorNome = async (nomeNormalizado, normalizar) =>
  (await readCategorias()).find((c) => normalizar(c.nome) === nomeNormalizado)

export const criar = (dados) =>
  updateCategorias((lista) => {
    const categoria = { id: nextId(lista), ...dados }
    lista.push(categoria)
    return categoria
  })

export const atualizar = (id, dados) =>
  updateCategorias((lista) => {
    const categoria = lista.find((c) => c.id === id)
    if (!categoria) return null
    Object.assign(categoria, dados)
    return categoria
  })

export const remover = (id) =>
  updateCategorias((lista) => {
    const i = lista.findIndex((c) => c.id === id)
    if (i === -1) return false
    lista.splice(i, 1)
    return true
  })