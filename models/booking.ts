import mongoose from 'mongoose'
const BookingSchema = new mongoose.Schema({
    bookingId:String,
    devotee: {
      name: String,
      email: String,
      phone: String
    },
    puja: {
      name: String
    },
    bookingDate: Date,
    amount: Number,
    status: String,
    payment: {
      status: String,
      method: String,
      currency: String
    },
    createdAt: Date,
    updatedAt: Date
})

export default mongoose.models.Bookings || mongoose.model('Bookings',BookingSchema)
