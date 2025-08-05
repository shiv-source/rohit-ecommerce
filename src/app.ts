import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import morgan from 'morgan'
import bodyParser from 'body-parser'
import { globalErrorHandler } from './middlewares/errorHandler'
import { ResponseBuilder } from './utils/responseBuilder'
import appRouter from './routes/app.routes'
import './config/db'

export const app = express()

app.use(cors({
    origin: "*",
    credentials: true
}))

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false }))
app.use(morgan('dev'))

app.use('/api/v1', appRouter)

app.get('/health-check', (req: Request, res: Response, next: NextFunction) => {
    try {
        const timestamp = new Date().toISOString()
        ResponseBuilder({ res, message: 'Server is running', data: { timestamp } })
    } catch (err) {
        next(err)
    }
})

app.use(globalErrorHandler)
