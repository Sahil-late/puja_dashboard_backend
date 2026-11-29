import express from 'express'
import {updateBooking} from '../../features/booking/booking.controller.js'
const router = express.Router()
router.get('/update',updateBooking)
export default router