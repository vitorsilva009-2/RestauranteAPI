import { Router } from 'express'
import valida from '../middlewares/valida.js'
import { categoriaSchema, filtrosCategoriasSchema } from '../schemas/categoria.schema.js'
import * as ctrl from '../controllers/categorias.controller.js'

const router = Router()
router.get('/', valida(filtrosCategoriasSchema, 'query'), ctrl.listar)
router.get('/:id', ctrl.obter)
router.post('/', valida(categoriaSchema), ctrl.criar)
router.put('/:id', valida(categoriaSchema), ctrl.atualizar)
router.delete('/:id', ctrl.remover)

export default router