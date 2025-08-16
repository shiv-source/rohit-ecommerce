import { model, Schema, Document, Types } from 'mongoose'

export interface CartItem {
    productId: Types.ObjectId
    quantity: number
}

export interface CartDocument extends Document {
    userId: Types.ObjectId
    items: CartItem[]
    totalPrice?: number
    status?: 'active' | 'ordered' | 'abandoned'
    couponCode?: string
    discountApplied?: number
    createdAt: Date
    updatedAt: Date
}

export const cartSchema = new Schema(
    {
        userId: {
            type: {
                type: Types.ObjectId,
                ref: 'User',
                required: true
            }
        },
        totalPrice: {
            type: Number,
            default: 0
        },
        items: [
            {
                productId: {
                    type: Types.ObjectId,
                    ref: 'Product',
                    required: true
                },
                quantity: {
                    type: Number,
                    min: 1,
                    default: 1
                }
            }
        ],
        status: {
            type: String,
            enum: ['active', 'abandoned', 'ordered'],
            default: 'active'
        },
        couponCode: {
            type: String
        },
        discountApplied: {
            type: {
                type: Number,
                default: 0
            }
        }
    },
    {
        timestamps: true
    }
)

module.exports = model('', cartSchema)
