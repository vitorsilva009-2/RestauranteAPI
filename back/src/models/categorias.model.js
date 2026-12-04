import mongoose from 'mongoose'

const categoriaSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (_doc, ret) => {
        ret.id = ret._id.toString()
        delete ret._id
      },
    },
  }
)

const Categoria = mongoose.model('Categoria', categoriaSchema)

const idValido = (id) => mongoose.isValidObjectId(id)

export const listar = () => Categoria.find()

export const buscarPorId = async (id) =>
  idValido(id) ? Categoria.findById(id) : null

// normalizar é uma função JS, então não dá para usá-la dentro da query:
// buscamos as categorias e comparamos em memória (ok para poucas categorias)
export const buscarPorNome = async (nomeNormalizado, normalizar) =>
  (await Categoria.find()).find((c) => normalizar(c.nome) === nomeNormalizado)

export const criar = (dados) => Categoria.create(dados)

export const atualizar = async (id, dados) => {
  if (!idValido(id)) return null
  return Categoria.findByIdAndUpdate(id, dados, {
    new: true,
    runValidators: true,
  })
}

export const remover = async (id) => {
  if (!idValido(id)) return false
  const { deletedCount } = await Categoria.deleteOne({ _id: id })
  return deletedCount > 0
}