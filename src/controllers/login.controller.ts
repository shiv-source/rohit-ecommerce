import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/user.models'
import bcrypt from 'bcryptjs'
import { ResponseBuilder } from '../utils/responseBuilder'

export const Login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body

        // validate the inputs
        if (!email || !password) {
            ResponseBuilder({ res, statusCode: 400, success: false, message: 'email or password are required!' })
        }

        // Find user with password
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({
                message: 'Account not exists'
            })
        }

        // Compare the password
        const isMatch = await bcrypt.compare(password, user?.password)

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid Credentials'
            })
        }

        const payload = {
            _id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role
        }

        // Generate JWT
        const token = jwt.sign(payload, 'my_secret', { expiresIn: '2d' })

        ResponseBuilder({ res, message: 'Login Successful', data: { token } })
    } catch (error) {
        // global error handler
        console.log(error)
        next(error)
    }
}
