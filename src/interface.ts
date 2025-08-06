import { Types } from "mongoose"
import { Request } from 'express';

export interface Payload {
    _id: string  
}

export interface RequestContext<T = unknown> extends Request {
  context: T;
}
