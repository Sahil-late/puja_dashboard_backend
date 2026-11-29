import { Parser } from 'json2csv';
import Bookings from '../../../models/booking.js'
import connectDB from '../../../lib/connectDB.js';
import type { Request, Response } from 'express';

export const exportDevotees = async (req: Request, res: Response) => {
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
    ])


    const fields = [
      "name",
      "email",
      "phone",
      "totalBookings"
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(data);

    res.header('Content-Type', 'text/csv');
    res.attachment('devotees.csv');

    return res.send(csv);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: 'CSV export failed'
    });
  }
};



export const exportBookings = async (req: Request, res: Response) => {
  try {
    const data = await req.body
    console.log(data);


    const fields = [
      { label: "Booking ID", value: "id" },
      { label: "Devotee", value: "devotee" },
      { label: "Puja", value: "puja" },
      {
        label: "Date",
        value: (row: any) => row.date
          ? new Date(row.date).toLocaleDateString("en-IN")
          : ""
      },
      { label: "Amount", value: "amount" },
      { label: "Status", value: "status" }
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(data);

    res.header('Content-Type', 'text/csv');
    res.attachment('Bookings.csv');

    return res.send(csv);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: 'CSV export failed'
    });
  }
};



export const exportPayments = async (req: Request, res: Response) => {
  try {
    const data = await req.body

    const fields = [
      { label: "Transaction ID", value: "_id" },
      { label: "Booking ID", value: "bookingId" },
      { label: "Method", value: "payment.method" },
      { label: "Status", value: "payment.status" },
      { label: "Currency", value: "payment.currency" },
      {
        label: "Date", value: (row: any) => row.bookingDate ? new Date(row.bookingDate).toLocaleDateString("en-IN")
          : ""
      }
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(data);

    res.header('Content-Type', 'text/csv');
    res.attachment('payments.csv');

    return res.send(csv);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: 'CSV export failed'
    });
  }
};

