import { model , Schema , Types } from 'mongoose';

export interface logs {
    action: string
    productId: string
    productName: string
    category: string
    adminId: string
    adminName: string
}

const logSchema = new Schema({
    action : {                                                      // "ADD_PRODUCT" , "REMOVE_PRODUCT"
        type: String,
        required: true
    },
    productId: {
        type: Types.ObjectId,
        ref: "Product"
    },
    productName : {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    adminId: {
        type: Types.ObjectId,
        ref: "User"
    },
    adminName: {
        type: String,
        required: true
    }
},
{
    timestamps : true
})

export const LogModel = model('Log' , logSchema);