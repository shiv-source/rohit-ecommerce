import { Request, Response, NextFunction } from 'express'
import { ProductModel } from '../models/product.model'
import { ResponseBuilder } from '../utils/responseBuilder'

export const getProductsBySearch = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const query: any = {}
        const { min, max, search } = req.query

        const minPrice = Number(min)
        const maxPrice = Number(max)

        if (minPrice || maxPrice) {
            query.price = {}

            if (minPrice) {
                query['price']['$gte'] = min
            }
            if (maxPrice) {
                query['price']['$lte'] = max
            }
        }

        if (search) {
            const options = { $regex: search, $options: 'i' }
            query.$or = []
            query.$or.push({ title: options })
            query.$or.push({ category: options })
        }

        console.log(query)

        const products = await ProductModel.find(query).select('title category')
        const count = await ProductModel.countDocuments(query)

        ResponseBuilder({ res, message: 'product list fetched successfully', data: { count: count, products } })
    } catch (err) {
        console.log(err)
        next(err)
    }
}

export const getProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        ResponseBuilder({ res })
    } catch (err) {
        next(err)
    }
}

export const updateProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        ResponseBuilder({ res })
    } catch (err) {
        next(err)
    }
}

export const deleteProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        ResponseBuilder({ res })
    } catch (err) {
        next(err)
    }
}
