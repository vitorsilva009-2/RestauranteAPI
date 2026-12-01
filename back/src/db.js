
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_DIR = join(__dirname, '..', 'data')

const DB_CATEGORIAS = join(DATA_DIR, 'categorias.json')
const DB_PRATOS = join(DATA_DIR, 'pratos.json')


async function readJson(file) {
  try {
    const raw = await readFile(file, 'utf8')
    return JSON.parse(raw)
  } catch (err) {
    if (err.code === 'ENOENT') return []
    throw err
  }
}


async function writeJson(file, data) {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, JSON.stringify(data, null, 2), 'utf8')
}


function createStore(file) {
  let fila = Promise.resolve()

  return {
    read: () => readJson(file),

   
    update(fn) {
      const execucao = fila.then(async () => {
        const lista = await readJson(file)
        const resultado = await fn(lista)
        await writeJson(file, lista)
        return resultado
      })
      fila = execucao.catch(() => {})
      return execucao
    },
  }
}

const categorias = createStore(DB_CATEGORIAS)
const pratos = createStore(DB_PRATOS)

export const readCategorias = categorias.read
export const updateCategorias = categorias.update

export const readPratos = pratos.read
export const updatePratos = pratos.update


export const nextId = (lista) => Math.max(0, ...lista.map((i) => i.id)) + 1