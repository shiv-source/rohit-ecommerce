import { z } from 'zod';

export const UserSignupSchema = z.object({
    firstName: z.coerce.string().min(1 , 'firstName must be atleast 1 characters'),
    lastName: z.coerce.string().min(1 , 'lastName must be atleast 1 characters'),
    email: z.email("Invalid email"),
    password: z.string().min(5 , 'Password must be atleast 5 characters'),
    role: z.enum(['user' , 'admin'])
})

export const UserLoginSchema = z.object({
    email: z.email('Invalid email'),
    password: z.string().min(5, 'password must atleast 5 characters')
})

// Export types for User Safety
export type Login = z.infer<typeof UserSignupSchema>
export type Signup = z.infer<typeof UserSignupSchema>