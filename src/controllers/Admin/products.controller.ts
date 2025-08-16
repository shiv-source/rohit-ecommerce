import { Request, Response, NextFunction } from 'express'
import { Product, ProductModel } from '../../models/product.model'
import { ResponseBuilder } from '../../utils/responseBuilder'
import { LogModel } from '../../models/log.model'
import { RequestContext } from '../../interface'
import { User } from '../../models/user.models'


export const addProduct = async (req: RequestContext<{ user: User }>, res: Response, next: NextFunction) => {
    try {
        const { title, price, description, category, rating } = req.body as Product

        const productExist = await ProductModel.findOne({ title })

        if (productExist) {
            return ResponseBuilder({ res, statusCode: 409, message: 'Product already exists' })
        }

        const imageUrl = req.file ? (req.file as any).location : ''

        const product = new ProductModel({ title, price: Number(price), description, category, imageUrl, rating })

        await product.save()

        //  create log
        await LogModel.create({
            action: 'ADD_PRODUCT',
            productId: product._id,
            productName: product.title,
            category: product.category,
            adminId: req.context.user._id,
            adminName: `${req.context.user.firstName} ${req.context.user.lastName}`
        })
        
        return ResponseBuilder({ res, statusCode: 201, message: 'Product created successfully', data: product })
    } catch (err) {
        console.log(err)
        next(err)
    }
}

export const removeProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
    } catch (error) {}
}
