import mongoose from 'mongoose'

const pratoSchema = new mongoose.Schema(
  {
    // ajuste os campos conforme o seu projeto
    disponivel: { type: Boolean, default: true },
    nome: { type: String, required: true, trim: true },
    descricao: { type: String, trim: true },
    preco: { type: Number, required: true, min: 0 },
    categoriaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Categoria',
      required: true,
      index: true,
    },
    excluidoEm: { type: Date, default: null },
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

const Prato = mongoose.model('Prato', pratoSchema)

const idValido = (id) => mongoose.isValidObjectId(id)

// { excluidoEm: null } casa tanto com null quanto com campo inexistente
const ativos = { excluidoEm: null }

export const listar = () => Prato.find(ativos)

export const buscarPorId = async (id) =>
  idValido(id) ? Prato.findOne({ _id: id, ...ativos }) : null

export const existeComCategoria = async (categoriaId) =>
  idValido(categoriaId)
    ? !!(await Prato.exists({ categoriaId, ...ativos }))
    : false

export const criar = (dados) => Prato.create(dados)

export const atualizar = async (id, dados) => {
  if (!idValido(id)) return null
  return Prato.findOneAndUpdate({ _id: id, ...ativos }, dados, {
    new: true,
    runValidators: true,
  })
}

// soft delete, igual ao original
export const remover = async (id) => {
  if (!idValido(id)) return false
  const prato = await Prato.findOneAndUpdate(
    { _id: id, ...ativos },
    { excluidoEm: new Date() }
  )
  return !!prato
}