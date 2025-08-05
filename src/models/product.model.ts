import { model, Schema, Types } from 'mongoose'

export interface Product {
    _id: Types.ObjectId
    title: string
    price: number
    description: string
    category: string
    imageUrl: string
    rating: {
        rate: number
        count: number
    }
    createdAt: Date
    updatedAt: Date
}

const productSchema = new Schema<Product>(
    {
        title: { type: String, required: true, trim: true, index: true },
        price: { type: Number, required: true },
        description: { type: String, required: true, trim: true },
        category: { type: String, required: true, trim: true },
        imageUrl: { type: String, required: true, trim: true },
        rating: {
            rate: { type: Number, required: true },
            count: { type: Number, required: true }
        }
    },
    {
        timestamps: true
    }
)

export const ProductModel = model('Product', productSchema)
