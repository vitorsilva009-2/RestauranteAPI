import { Router } from 'express'
import valida from '../middlewares/valida.js'
import { pratoSchema, disponibilidadeSchema, filtrosPratosSchema } from '../schemas/prato.schema.js'
import * as ctrl from '../controllers/pratos.controller.js'

const router = Router()
router.get('/', valida(filtrosPratosSchema, 'query'), ctrl.listar)
router.get('/:id', ctrl.obter)
router.post('/', valida(pratoSchema), ctrl.criar)
router.put('/:id', valida(pratoSchema), ctrl.atualizar)
router.patch('/:id/disponibilidade', valida(disponibilidadeSchema), ctrl.alterarDisponibilidade)
router.delete('/:id', ctrl.remover)

export default router