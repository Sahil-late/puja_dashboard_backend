import { Login } from '../../models/admin.js'
import connectDB from '../../lib/connectDB.js'
import {verifyRefreshToken,generateAccessToken} from '../../utils/tokens.js'

export const refreshTokenServ = async (refreshToken:string) => {
    try {
        await connectDB()
        if(!refreshToken){
            return {
                status:401,
                msg:'Authentication Required',
            }
        }

        const decoded = verifyRefreshToken(refreshToken)
        
        if (
            typeof decoded === 'string' ||
            typeof decoded.sub !== 'string'
        ) {
            return {
                status:401,
                msg: 'Invalid access token'
            }
        }

        const admin = await Login.findOne({_id:decoded.sub})
        const accessToken =  generateAccessToken(admin?.id)
        return {
            status: 201,
            msg: 'User Authenticated Successfully',
            accessToken
        };

    } catch (error) {        
        return {
            msg: error,
            status: 500,
        }
    }
}



export const meServ = async (_id:string) => {
    try {
        await connectDB()
        const admin = await Login.findOne({
           _id
        })
        
        if (!admin) {
            return {
                msg: 'Authentication Required',
                status: 401,
            }
        }
        
        return {
            status: 200,
            msg: 'login successfully',
            location:'/dashboard'
        };

    } catch (error) {
        return {
            msg: error,
            status: 500,
        }
    }
}