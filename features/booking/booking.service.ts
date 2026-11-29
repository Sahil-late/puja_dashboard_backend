import Booking from '../../models/booking.js'
import connectDB from '../../lib/connectDB.js'

const updateBookingServ = async (id: string, status: string) => {
    try {
        await connectDB()
        const update = await Booking.updateOne({ bookingId: id }, {
            $set: {
                status: status
            }
        })
        if (update.modifiedCount) {
            return { msg: 'booking status updated' }
        }
        return { msg: 'something went wrong' }
    } catch (err) {
        return err
    }
}

export { updateBookingServ }