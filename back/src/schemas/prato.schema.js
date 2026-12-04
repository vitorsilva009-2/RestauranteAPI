import { z } from 'zod'

const objectId = (msg = 'Identificador inválido.') =>
  z.string({ required_error: msg, invalid_type_error: msg }).regex(/^[0-9a-fA-F]{24}$/, msg)

export const pratoSchema = z.object({
  nome: z
    .string({ required_error: 'O nome é obrigatório.' })
    .trim()
    .min(2, 'O nome deve ter ao menos 2 caracteres.')
    .max(80, 'O nome deve ter no máximo 80 caracteres.'),
  descricao: z.string().trim().max(300, 'A descrição deve ter no máximo 300 caracteres.').optional(),
  preco: z
    .number({ required_error: 'O preço é obrigatório.', invalid_type_error: 'O preço deve ser um número.' })
    .positive('O preço deve ser maior que zero.'),
  disponivel: z.boolean({ invalid_type_error: 'Disponível deve ser true ou false.' }).optional(),
  categoriaId: objectId('A categoria é obrigatória e deve ser um identificador válido.'),
})

export const disponibilidadeSchema = z.object({
  disponivel: z.boolean({
    required_error: 'Informe a disponibilidade.',
    invalid_type_error: 'Disponível deve ser true ou false.',
  }),
})

export const filtrosPratosSchema = z.object({
  categoriaId: objectId('categoriaId deve ser um identificador válido.').optional(),
  busca: z.string().trim().optional(),
  disponivel: z
    .enum(['true', 'false'], { errorMap: () => ({ message: 'disponivel deve ser true ou false.' }) })
    .optional()
    .transform((v) => (v === undefined ? undefined : v === 'true')),
  page: z.string().optional(),
  limit: z.string().optional(),
  sort: z.string().optional(),
})