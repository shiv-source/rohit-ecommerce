import multerS3 from 'multer-s3'
import multer from 'multer'
import { S3Client } from '@aws-sdk/client-s3'
import { appConfig } from '../config/config'

const s3 = new S3Client({
    region: appConfig.AWS_REGION,
    credentials: {
        accessKeyId: appConfig.AWS_ACCESS_KEY,
        secretAccessKey: appConfig.AWS_SECRET_KEY // FIXED
    }
})

const fileUpload = multer({
    storage: multerS3({
        s3: s3,
        bucket: appConfig.S3_BUCKET_NAME,
        metadata: (req, file, cb) => {
            cb(null, { fieldName: file.fieldname })
        },
        key: (req, file, cb) => {
            const fileExt = file.originalname.split('.').pop()
            cb(null, `products/${Date.now()}.${fileExt}`)
        }
    }),
    fileFilter: (req, file, cb) => {
        const mimeTypes = /^image\/(jpeg|jpg|png|gif)$/.test(file.mimetype.toLowerCase())
        const isExtNameValid = /\.(jpeg|jpg|png|gif)$/.test(file.originalname.toLowerCase())

        if (mimeTypes && isExtNameValid) {
            return cb(null, true)
        }
        return cb(new Error('Only JPEG, PNG, GIF are allowed'))
    },
    limits: { fileSize: 3 * 1024 * 1024 } // FIXED
})

export const fileUploads = fileUpload.single('file');