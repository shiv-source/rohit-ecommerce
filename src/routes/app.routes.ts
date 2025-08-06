import { Router } from 'express'
import productRouter from './product.routes'
import authRoutes from './auth.routes'

const router = Router()

router.use('/product', productRouter)
router.use('/auth', authRoutes)

export default router
