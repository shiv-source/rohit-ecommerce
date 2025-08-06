import { Router } from 'express'
import { getProductsBySearch } from '../controllers/product.controller'
import { Auth } from '../middlewares/auth'
import { addProduct } from '../controllers/Admin/products.controller'
import { Login } from '../controllers/login.controller'

const router = Router()

// Non-Protected Route
router.get('/list', getProductsBySearch)

router.post('/login' , Login);
// Protected Route
//router.post('/admin/addProduct' , Auth('admin'), addProduct);

export default router
