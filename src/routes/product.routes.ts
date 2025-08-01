import { Router } from 'express'
import { createProduct } from '../controllers/product'

const router = Router()

router.use('/', createProduct)

export default router
