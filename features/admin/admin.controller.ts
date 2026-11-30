import type { Request, Response, NextFunction } from "express"
import { addAdminServ, loginAdminServ, updateProfileServ, ProfileServ, changePasswordServ } from './admin.service.js'
import 'express';

declare global {
    namespace Express {
        interface Request {
            adminId: string;
        }
    }
}


export const addAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.adminId
        const { email, password, admin } = req.body;
        const service = await addAdminServ(email, password, admin, id)
        return res.status(service.status).json({ msg: service.msg })
    } catch (err) {
        next(err)
    }
}


export const loginAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { email, password } = req.body;
        const service = await loginAdminServ(email, password)
        if (service.status === 201) {
    console.log('Access token generated:', !!service.tokens?.accessToken);
    console.log('Refresh token generated:', !!service.tokens?.refreshToken);
    if(!service.tokens.refreshToken || !service.tokens.accessToken) return res.status(400).json('this is a problem')
    res.cookie('refreshToken', service?.tokens?.refreshToken!, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: '/'
    });

    res.cookie('accessToken', service?.tokens?.accessToken!, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 15 * 60 * 1000,
        path: '/'
    });
}

        return res.status(service.status).json({ msg: service.msg, location: service.location })
    } catch (err) {
        next(err)
    }
}


export const logoutAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: '/'
        });

        res.clearCookie('accessToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: '/'
        });

        return res.status(200).json({ msg: 'logout successfully' })
    } catch (err) {
        next(err)
    }
}

export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name } = req.body;
        const { adminId, file } = req
        const data = await updateProfileServ(name, adminId, file)
        return res.status(data.status).json({ msg: data.msg, profile: data.profile })
    } catch (error) {
        next(error)
    };
}


export const Profile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let id = req?.adminId
        const data = await ProfileServ(id)
        return res.status(data.status).json({ msg: data.msg, profile: data.profile })
    } catch (error) {
        next(error)
    }
};


export const changePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let id = req?.adminId
        const { password } = await req.body
        const data = await changePasswordServ(id, password)
        return res.status(data.status).json({ msg: data.msg, profile: data.profile })
    } catch (error) {
        next(error)
    }
};
