import type{ Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/tokens.js';

export interface AuthRequest extends Request {
    adminId?: string;
}

export const authenticate = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const accessToken = req?.cookies?.accessToken;        
        const decoded = verifyAccessToken(accessToken);

        if (
            typeof decoded === 'string' ||
            typeof decoded.sub !== 'string'
        ) {
            return res.status(401).json({
                msg: 'Invalid access token'
            });
        }
        req.adminId = decoded.sub;                
        next();

    } catch (error) {
        return res.status(401).json({
            msg: 'Access token expired or invalid'
        });
    }
};