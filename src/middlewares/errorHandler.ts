import { Request, Response, NextFunction } from 'express'

export const globalErrorHandler = (error: unknown, req: Request, res: Response, next: NextFunction) => {
    if(process.env.NODE_ENV === 'development') {
        console.log(`[Error] : ${(<Error>error).message}`)
        console.log(`[Stack] : ${(<Error>error).stack}`)
    }
    return res.status(500).json({
        statusCode: 500,
        success: false,
        message: 'Internal Server Error'
    })
}
