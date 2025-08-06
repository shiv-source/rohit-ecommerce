import { Signup } from './../controllers/signup.controller'
import { Router } from 'express'
import { Login } from '../controllers/login.controller'

const router = Router()

router.post('/login', Login)
router.post('/signup', Signup)

export default router
