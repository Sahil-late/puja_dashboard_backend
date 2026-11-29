import type { Request,Response,ErrorRequestHandler,NextFunction } from "express";
export default (err:unknown,req:Request,res:Response,next:NextFunction)=>{
    return res.status(500).json(err.message)
}