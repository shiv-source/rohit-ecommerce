import { Request, Response, NextFunction } from 'express'
import { Product, ProductModel } from '../../models/product.model'
import { ResponseBuilder } from '../../utils/responseBuilder'

export const addProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { title, price, description, category, imageUrl, rating } = req.body as Product

        const productExist = await ProductModel.findOne({ title })

        if (productExist) {
            ResponseBuilder({ res, statusCode: 409, message: 'Product already exists' })
        }

        const product = new ProductModel({ title, price : Number(price), description, category, imageUrl, rating })

        await product.save()

        ResponseBuilder({ res, statusCode: 201, message: 'Product created successfully', data: product })
    } catch (err) {
        console.log(err);
        next(err)
    }
}

export const removeProduct = async (req: Request , res: Response , next : NextFunction) => {
    try {
        
    } catch (error) {
        
    }
}