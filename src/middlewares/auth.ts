import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { Types } from 'mongoose'
import { RequestContext, Payload } from '../interface'
import userModels, { User } from '../models/user.models'
import { appConfig } from '../config/config'

export const Auth =
    (...roles: string[]) =>
    async (req: RequestContext<{ user: User }>, res: Response, next: NextFunction) => {
        try {
            const token = req.headers['authorization']?.split(' ')[1]

            if (!token) {
                return res.status(401).json({
                    message: 'No token provided! '
                })
            }

            const decoded = jwt.verify(token, appConfig.SECRET_KEY!) as Payload

            const user = (await userModels.findById(decoded._id)) as User
            if (!user) throw new Error('User not found')

            req.context.user = user
            if (roles.length && !roles.includes(user.role)) {
                throw new Error('Access denied! insufficient permissions')
            }
            next()
        } catch (error) {
            next(error)
        }
    }
