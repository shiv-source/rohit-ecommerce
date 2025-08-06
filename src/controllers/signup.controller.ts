import { Request, Response, NextFunction } from 'express'
import User from '../models/user.models'
import bcrypt from 'bcryptjs'
import { ResponseBuilder } from '../utils/responseBuilder'
import jwt from 'jsonwebtoken'
import { appConfig } from '../config/config'

export const Signup = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { firstName, lastName, email, password, role } = req.body

        // validate the inputs
        if (!firstName || !lastName || !email || !password) {
            return ResponseBuilder({ res, statusCode: 400, message: 'All fields are mandatory', success: false })
        }

        // validate the User Existence
        if (email.includes('@')) {
            const existingUser = await User.findOne({ email })
            if (existingUser) {
                return ResponseBuilder({ res, statusCode: 409, message: 'User Registered already', success: false })
            }
        }

        // hash the password
        const hashedPassword = await bcrypt.hash(password, 10) // Salt the password

        const user = new User({
            firstName,
            lastName,
            password: hashedPassword,
            email,
            role
        })

        // Save user into database
        await user.save()

        const payload = {
            _id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role
        }

        const token = jwt.sign(payload, appConfig.SECRET_KEY, { expiresIn: '2d' })

        return ResponseBuilder({ res, statusCode: 201, message: 'New User created Successfully', data: { token } })
    } catch (error) {
        next(error)
    }
}
