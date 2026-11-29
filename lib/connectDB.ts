import mongoose from 'mongoose'
import env from 'dotenv'
env.config()
export default async()=>{
    const conn = await mongoose.connect(`${process.env.MONGODB_URI}`)
    return conn
}