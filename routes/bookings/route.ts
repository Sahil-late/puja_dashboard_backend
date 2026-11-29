import express from 'express'
import {cardsCompData,bookingTrends,totalBookings,allBookings,recentBookings,allDevotees,payments} from '../../features/bookings/bookings.controller.js'
const router = express.Router()
router.get('/',bookingTrends)
router.get('/totalBookings',totalBookings)
router.get('/recentBookings',recentBookings)
router.get('/allBookings',allBookings)
router.get('/cardsData',cardsCompData)
router.get('/allDevotees',allDevotees)
router.get('/payments',payments)


export default router