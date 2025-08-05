import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { Types } from 'mongoose'
import { RequestContext, Payload, User } from '../interface'
import userModels from '../models/user.models'
import { appConfig } from '../config/config'

export const Auth =
    (...roles: string[]) =>
    async (req: RequestContext, res: Response, next: NextFunction) => {
        const token = req.headers['authorization']?.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                message: 'No token provided! '
            })
        }

        try {
            const decoded = jwt.verify(token, appConfig.SECRET_KEY!) as Payload

            const user = (await userModels.findById(decoded._id)) as User
            if (!user) throw new Error('User not found')

            req.user = user
            if (roles.length && !roles.includes(user.role)) {
                throw new Error('Access denied! insufficient permissions')
            }
            next()
        } catch (error) {
            next(error)
        }
    }
