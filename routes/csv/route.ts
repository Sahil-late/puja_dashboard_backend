import express from 'express'
import {exportDevotees,exportBookings,exportPayments} from '../../features/csv/bookings/bookings.controller.js'
const router = express.Router()

router.get('/allDevotees',exportDevotees)
router.post('/bookings',exportBookings)
router.post('/payments',exportPayments)



export default router