import { Response } from 'express'

export interface ResponseBuilderOptions {
    res: Response
    statusCode?: number
    success?: boolean
    message?: string
    data?: { [key: string]: any }
    error?: { [key: string]: any }
}

export const ResponseBuilder = (options: ResponseBuilderOptions) => {
    let { res, statusCode, success, message, data, error } = options

    if (!statusCode) {
        statusCode = 200
        success = true
        if (!message) {
            message = 'Operation successful'
        }
    }

    return res.status(statusCode).json({
        statusCode,
        success,
        message,
        data,
        error
    })
}
