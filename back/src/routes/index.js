import { Router } from 'express'
import categoriasRoutes from './categorias.routes.js'
import pratosRoutes from './pratos.routes.js'
import cardapioRoutes from './cardapio.routes.js'

const router = Router()
router.use('/categorias', categoriasRoutes)
router.use('/pratos', pratosRoutes)
router.use('/cardapio', cardapioRoutes)

export default router