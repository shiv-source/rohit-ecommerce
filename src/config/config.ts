import dotenv from "dotenv"
dotenv.config()

export const appConfig = {
    PORT : 5000,
    NODE_ENV: process.env.NODE_ENV ?? '',
    SECRET_KEY: process.env.SECRET_KEY ?? ''
}

