import { readPratos, updatePratos, nextId } from '../db.js'

const ativo = (p) => !p.excluidoEm

export const listar = async () => (await readPratos()).filter(ativo)

export const buscarPorId = async (id) =>
  (await readPratos()).find((p) => p.id === id && ativo(p))

export const existeComCategoria = async (categoriaId) =>
  (await readPratos()).some((p) => p.categoriaId === categoriaId && ativo(p))

export const criar = (dados) =>
  updatePratos((lista) => {
    const prato = { id: nextId(lista), ...dados }
    lista.push(prato)
    return prato
  })

export const atualizar = (id, dados) =>
  updatePratos((lista) => {
    const prato = lista.find((p) => p.id === id && ativo(p))
    if (!prato) return null
    Object.assign(prato, dados)
    return prato
  })


export const remover = (id) =>
  updatePratos((lista) => {
    const prato = lista.find((p) => p.id === id && ativo(p))
    if (!prato) return false
    prato.excluidoEm = new Date().toISOString()
    return true
  })