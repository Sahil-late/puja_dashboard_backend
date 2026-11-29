import jwt from 'jsonwebtoken';

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET!;

export const generateAccessToken = (adminId: string) => {
    return jwt.sign(
        { sub: adminId },
        ACCESS_SECRET,
        { expiresIn: '15m' }
    );
};

export const generateRefreshToken = (adminId: string) => {
    return jwt.sign(
        { sub: adminId },
        REFRESH_SECRET,
        { expiresIn: '7d' }
    );
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, ACCESS_SECRET);
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, REFRESH_SECRET);
};