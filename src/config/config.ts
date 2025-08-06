// import dotenv from "dotenv"
// dotenv.config()

// const port = process.env.PORT ? Number(process.env.PORT) : 5000
// export const appConfig = {
//     PORT : port,
//     NODE_ENV: process.env.NODE_ENV ?? '',
//     SECRET_KEY: process.env.SECRET_KEY ?? ''
// }



import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

// 1) Define schema for env variables
const envSchema = z.object({
  PORT: z.coerce.number().default(5000),         // coerce converts string to number
  NODE_ENV: z.enum(['development', 'production', 'test']).optional(),
  SECRET_KEY: z.string().min(1, 'SECRET_KEY is required')
});

// 2) Parse & validate process.env
const parsedEnv = envSchema.parse({
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  SECRET_KEY: process.env.SECRET_KEY
});

// 3) Export appConfig from validated env
export const appConfig = {
  PORT: parsedEnv.PORT,
  NODE_ENV: parsedEnv.NODE_ENV ?? 'development',
  SECRET_KEY: parsedEnv.SECRET_KEY
};
