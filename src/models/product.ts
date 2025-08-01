import { model, Schema, Types } from 'mongoose'

export interface Product {
    _id: Types.ObjectId
    title: string
    price: number
    description: string
    category: string
    image: string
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
        image: { type: String, required: true, trim: true },
        rating: {
            rate: { type: Number, required: true },
            count: { type: Number, required: true }
        }
    },
    {
        timestamps: true
    }
)

productSchema.index({ title: 1 })

export const ProductModel = model('Product', productSchema)
