import { Types } from "mongoose"
import { Request } from 'express';

export interface User {
    _id: Types.ObjectId
    role: string
}

export interface Payload {
    _id: string  
}

export interface RequestContext extends Request {
    user? : User
}

export interface Address {
    city? : string
    state?: string
    country?: string
    street?: string
    house_no?:string
}