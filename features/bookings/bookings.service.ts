import Bookings from '../../models/booking.js'
import connectDB from '../../lib/connectDB.js'
type cardData = { status: number, msg: string, data?: { totalBookings: number, totalRevenue: number, totalPaid: number, confirmBookings: number } | any }
const cardsCompDataServ = async (): Promise<cardData> => {
    try {

        await connectDB()
        const cardsData = await Bookings.aggregate([
            {
                $group: {
                    _id: null,
                    totalBookings: { $sum: 1 },
                    totalRevenue: { $sum: "$amount" },
                    pendingBookings: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "pending"] },
                                1,
                                0
                            ]
                        }
                    },
                    confirmBookings: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "confirmed"] },
                                1,
                                0
                            ]
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0, totalBookings: 1, totalRevenue: 1, pendingBookings: 1, confirmBookings: 1
                }
            }
        ])

        return { status: 200, msg: 'data extracted successfully', data: cardsData }
    } catch (err: any) {
        return { status: 500, msg: err.message }
    }
} // total number of bookings | total number of pending bookings... etc


const bookingTrendsServ = async (days: number) => {
    try {
        await connectDB()
        const trends = await Bookings.aggregate([
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%d %b",
                            date: "$bookingDate",
                            timezone: "Asia/Kolkata"
                        }
                    },
                    bookings: { $sum: 1 },
                    revenue: {
                        $sum: {
                            $cond: [
                                { $eq: ["$payment.status", "paid"] },
                                "$amount",
                                0
                            ]
                        }
                    }
                }
            },
            {
                $sort: { _id: 1 }
            },

            {
                $project: {
                    _id: 0,
                    date: "$_id",
                    bookings: 1,
                    revenue: 1
                }
            }
        ]);

        return trends.splice(0, days)
    } catch (err) {
        console.error(err)
    }
}


const totalBookingsServ = async (): Promise<cardData> => {
    try {

        await connectDB()
        const cardsData = await Bookings.aggregate([
            {
                $group: {
                    _id: null,
                    bookings: { $sum: 1 },
                    pendingBookings: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "pending"] },
                                1,
                                0
                            ]
                        }
                    },
                    confirmBookings: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "confirmed"] },
                                1,
                                0
                            ]
                        }
                    },
                    cancelledBookings: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "cancelled"] },
                                1,
                                0
                            ]
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0, bookings: 1, cancelledBookings: 1, pendingBookings: 1, confirmBookings: 1
                }
            }
        ])

        return { status: 200, msg: 'data extracted successfully', data: cardsData }
    } catch (err: any) {
        return { status: 500, msg: err.message }
    }
}

const recentBookingsServ = async () => {
    try {
        await connectDB()
        const data = await Bookings.aggregate([
            {
                $sort: { bookingDate: -1, _id: -1 }
            },
            {
                $limit: 10
            },
            {
                $project: {
                    _id: 0,
                    id: "$bookingId",
                    devotee: "$devotee.name",
                    puja: "$puja.name",
                    date: "$bookingDate",
                    amount: 1,
                    status: 1
                }
            }
        ]);
        return { status: 200, msg: 'recent bookings found', data }
    } catch (err) {
        return { status: 500, msg: err }
    }
}

const allBookingsServ = async () => {
    try {
        await connectDB()
        const data = await Bookings.aggregate([
            {
                $sort: { bookingDate: -1, _id: -1 }
            },
            {
                $project: {
                    _id: 0,
                    id: "$bookingId",
                    devotee: "$devotee.name",
                    puja: "$puja.name",
                    date: "$bookingDate",
                    amount: 1,
                    status: 1
                }
            }
        ]);
        return data
    } catch (err) {
        return err
    }
}

const allDevoteseServ = async () => {
    try {
        await connectDB()
        const data = await Bookings.aggregate([
            {
                $group: {
                    _id: '$devotee.email', totalBookings: { $sum: 1 }, name: { $first: "$devotee.name" }, phone: { $first: "$devotee.phone" }
                }
            },
            {
                $project: {
                    email: '$_id', name: 1, totalBookings: 1, phone: 1, _id: 0
                }
            }
        ]);
        return { status: 200, msg: 'found devotee details', data }
    } catch (err) {
        return { status: 200, msg: err }
    }
}

const paymentsServ = async () => {
    try {
        await connectDB()
        let data = await Bookings.find({}, { 'payment': 1, bookingId: 1, amount: 1, bookingDate: 1 })
        return { status: 200, msg: 'payments data extracted successfully', data }
    } catch (err) {
        return { status: 500, msg: err }
    }
}
export { cardsCompDataServ, bookingTrendsServ, totalBookingsServ, recentBookingsServ, allBookingsServ, allDevoteseServ, paymentsServ }