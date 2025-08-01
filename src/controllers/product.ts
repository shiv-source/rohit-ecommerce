import { Request, Response, NextFunction } from 'express'
import { Product, ProductModel } from '../models/product'
import { ResponseBuilder } from '../utils/responseBuilder'

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { title, price, description, category, image, rating } = req.body as Product

        const productExist = await ProductModel.findOne({ title })

        if (productExist) {
            ResponseBuilder({ res, statusCode: 409, message: 'Product already exists' })
        }

        const product = new ProductModel({ title, price, description, category, image, rating })

        await product.save()

        ResponseBuilder({ res, statusCode: 201, message: 'Product created successfully', data: product })
    } catch (err) {
        next(err)
    }
}

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const query: any = {}
        const { min, max, search } = req.query

        if (min || max) {
            query.price = {}

            if (min) {
                query['price']['$gte'] = min
            }
            if (max) {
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

        const products = await ProductModel.find(query)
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
