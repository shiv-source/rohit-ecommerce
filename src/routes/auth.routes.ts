import { Signup } from './../controllers/signup.controller'
import { Router } from 'express'
import { Login } from '../controllers/login.controller'
import { validate } from '../middlewares/zodValidator'
import { UserLoginSchema, UserSignupSchema } from '../dto/user.dto'
import { fileUploads } from '../middlewares/fileUpload'
const router = Router()

router.post('/login', validate(UserLoginSchema), Login)
router.post('/signup', validate(UserSignupSchema), Signup)
router.post('/upload' , fileUploads , (req, res) => {
res.json({
    message: 'File uploaded successfully',
    file: (req.file as Express.MulterS3.File).location   // url from S3
})
})

export default router
