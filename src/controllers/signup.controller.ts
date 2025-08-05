import { Request, Response, NextFunction } from 'express'
import User from '../models/user.models'
import bcrypt from 'bcryptjs'
import { ResponseBuilder } from '../utils/responseBuilder'

export const Signup = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { firstName, lastName, email, password, address, role } = req.body

        // validate the inputs
        if (!firstName || !lastName || !email || !password || !address) {
            return ResponseBuilder({ res, statusCode: 400, message: 'All fields are mandatory', success: false })
        }

        // validate the User Existence
        if (email && email.includes('@')) {
            const isUserExist = await User.findOne({ email })
            if (isUserExist) {
                return ResponseBuilder({ res, statusCode: 409, message: 'User Registered already', success: false })
            }
        }

        // hash the password
        const hashedPassword = await bcrypt.hash(password, 10) // Salt the password

        const newUser = new User({
            firstName,
            lastName,
            password: hashedPassword,
            email,
            address,
            role
        })

        // Save user into database
        const saveUser = await newUser.save()

        ResponseBuilder({ res, statusCode: 201, message: 'New User created Successfully', data: { saveUser } })
    } catch (error) {
        console.log(error)
        next(error)
    }
}
