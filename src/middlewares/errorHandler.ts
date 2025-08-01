import { Request, Response, NextFunction } from 'express'

export const globalErrorHandler = (error: unknown, req: Request, res: Response, next: NextFunction) => {
    return res.status(500).json({
        statusCode: 500,
        success: false,
        message: 'Internal Server Error'
    })
}
