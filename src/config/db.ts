import mongoose from 'mongoose'

const MONGO_URI = 'mongodb://localhost:27017/rohit-ecom'

async function connectToMongoDb() {
    try {
        await mongoose.connect(MONGO_URI)

        console.log(`DB connected to server : ${MONGO_URI}`)
    } catch (err) {
        console.log(`Error in connecting to DB : ${(<Error>err).message}`)
        throw err
    }
}

connectToMongoDb()
