import { Types } from 'mongoose'
import { Schema, model, Document } from 'mongoose'
import { Address } from '../interface'

export type RoleType = 'user' | 'admin'

export interface User extends Document {
    _id: Types.ObjectId
    firstName: string
    lastName: string
    avatar?: string
    email: string
    password: string
    role: RoleType
    address?: Address
    createdAt: Date
    updatedAt: Date
}

const userSchema = new Schema<User>(
    {
        firstName: {
            type: String,
            required: true,
            trim: true
        },
        lastName: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
            trim: true
        },
        address: {
            type: [String],
            trim: true
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
            required: true
        }
    },
    {
        timestamps: true
    }
)

export default model<User>('User', userSchema)
