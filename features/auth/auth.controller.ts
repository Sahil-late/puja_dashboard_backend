import type { Request, Response, NextFunction } from "express"
import { meServ, refreshTokenServ } from "./auth.service.js";

export const me = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req?.adminId;
        const service = await meServ(id)
        return res.status(service.status).json({ msg: service.msg, location: service?.location })
    } catch (err) {
        next(err)
    }
}

export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const refreshToken = req?.cookies?.refreshToken;
        const service = await refreshTokenServ(refreshToken)
        if (service.status === 201) {
            res.cookie('accessToken', service?.accessToken!, {
               httpOnly: true,
               secure: process.env.NODE_ENV === 'development',
               sameSite: process.env.NODE_ENV === 'development' ? 'none' : 'lax',
               maxAge: 5 * 60 * 1000,
               path: '/'
            });
            return res.status(service.status).json({ msg: service.msg })
        }
        return res.status(service.status).json({ msg: service.msg })
    } catch (err) {
        next(err)
    }
}
