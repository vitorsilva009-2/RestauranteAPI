import { z } from 'zod'

export const categoriaSchema = z.object({
  nome: z
    .string({ required_error: 'O nome é obrigatório.', invalid_type_error: 'O nome deve ser texto.' })
    .trim()
    .min(2, 'O nome deve ter ao menos 2 caracteres.')
    .max(50, 'O nome deve ter no máximo 50 caracteres.'),
  descricao: z.string().trim().max(200, 'A descrição deve ter no máximo 200 caracteres.').optional(),
})

export const filtrosCategoriasSchema = z.object({
  nome: z.string().trim().optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
  sort: z.string().optional(),
})