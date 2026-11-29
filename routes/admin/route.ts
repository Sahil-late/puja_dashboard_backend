import express from 'express'
import {addAdmin,loginAdmin,logoutAdmin} from '../../features/admin/admin.controller.js'
import {authenticate} from '../../middlewares/auth.middleware.js'
import connectDB from '../../lib/connectDB.js'
import {Login} from '../../models/admin.js'

const router = express.Router()

router.post('/add',authenticate,addAdmin)
router.post('/login',loginAdmin)
router.get('/logout',authenticate,logoutAdmin)
router.get('/',async(req,res)=>{
    await connectDB()
    let logins = await Login.find().select('+password')
    console.log(logins);
    
    return res.json(logins)
})

router.get('/del',async(req,res)=>{
    await connectDB()
    let logins = await Login.deleteMany({})
    return res.json(logins)
})
export default router