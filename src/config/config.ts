import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

console.log("process.env.NODE_ENV => ", process.env.NODE_ENV)

// 1) Define schema for env variables
const envSchema = z.object({
  PORT: z.coerce.number().default(5000),         // coerce converts string to number
  NODE_ENV: z.enum(['development', 'production', 'test']).optional(),
  SECRET_KEY: z.string().min(1, 'SECRET_KEY is required'),
  AWS_ACCESS_KEY: z.string(),
  AWS_SECRET_KEY: z.string(),
  AWS_REGION: z.string(),
  S3_BUCKET_NAME: z.string()
});

// 2) Parse & validate process.env
const parsedEnv = envSchema.parse({
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  SECRET_KEY: process.env.SECRET_KEY,
  AWS_ACCESS_KEY: process.env.AWS_ACCESS_KEY,
  AWS_SECRET_KEY: process.env.AWS_SECRET_KEY,
  AWS_REGION: process.env.AWS_REGION,
  S3_BUCKET_NAME: process.env.S3_BUCKET_NAME
});

// 3) Export appConfig from validated env
export const appConfig = {
  PORT: parsedEnv.PORT,
  NODE_ENV: parsedEnv.NODE_ENV ?? 'development',
  SECRET_KEY: parsedEnv.SECRET_KEY,
  AWS_ACCESS_KEY: parsedEnv.AWS_ACCESS_KEY,
  AWS_SECRET_KEY: parsedEnv.AWS_SECRET_KEY,
  AWS_REGION: parsedEnv.AWS_REGION,
  S3_BUCKET_NAME: parsedEnv.S3_BUCKET_NAME
};

console.log(appConfig)
export const isProduction = appConfig.NODE_ENV === 'production'

export const isDevelopment = appConfig.NODE_ENV === 'development'
