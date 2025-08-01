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
        ResponseBuilder({ res })
    } catch (err) {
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
