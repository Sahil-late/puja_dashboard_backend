import type{ Request,Response,NextFunction } from "express"
import {updateBookingServ} from './booking.service.js'
const updateBooking = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const {id,status} = req.query        
        const data = await updateBookingServ(id,status)
        return res.status(200).json(data)
    }catch(err){
        next(err)
    }
}

export {updateBooking}