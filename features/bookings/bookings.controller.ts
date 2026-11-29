import type{ Request,Response,NextFunction } from "express"
import { cardsCompDataServ ,bookingTrendsServ,totalBookingsServ,recentBookingsServ,allBookingsServ,allDevoteseServ,paymentsServ} from "./bookings.service.js"
const cardsCompData = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const data = await cardsCompDataServ()
        return res.status(data.status).json(data)
    }catch(err){
        next(err)
    }
} // total number of bookings | total number of pending bookings ...etc

const bookingTrends = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const {days} = req.query
        const data = await bookingTrendsServ(Number(days))
        return res.status(200).json(data)
    }catch(err){
        next(err)
    }
}

const totalBookings = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const data = await totalBookingsServ()
        return res.status(data.status).json(data)
    }catch(err){
        next(err)
    }
}


const recentBookings = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const data = await recentBookingsServ()
        return res.status(data.status).json(data.data)
    }catch(err){
        next(err)
    }
}


const allBookings = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const data = await allBookingsServ()
        return res.status(200).json(data)
    }catch(err){
        next(err)
    }
}

const allDevotees = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const data = await allDevoteseServ()
        return res.status(data.status).json(data.data)
    }catch(err){
        next(err)
    }
}


const payments = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const data = await paymentsServ()
        return res.status(200).json(data)
    }catch(err){
        next(err)
    }
}


export {cardsCompData,bookingTrends,totalBookings,recentBookings,allBookings,allDevotees,payments}