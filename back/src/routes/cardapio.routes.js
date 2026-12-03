import { Router } from 'express'
import * as ctrl from '../controllers/cardapio.controller.js'

const router = Router()
router.get('/', ctrl.obter)

export default router