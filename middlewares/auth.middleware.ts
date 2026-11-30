import type{ Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/tokens.js';

export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const accessToken = req.cookies?.accessToken;

        if (!accessToken) {
            return res.status(401).json({
                msg: 'Access token missing'
            });
        }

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
        console.error('JWT Error:', error);

        return res.status(401).json({
            msg: 'Access token expired or invalid'
        });
    }
};
