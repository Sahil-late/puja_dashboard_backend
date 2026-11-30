import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Bookings from "./routes/bookings/route.js";
import Booking from "./routes/booking/route.js";
import Puja from './routes/puja/route.js'
import errorMiddleware from "./middlewares/error.middleware.js";
import CSV from './routes/csv/route.js'
import Admin from './routes/admin/route.js'
import cookieParser from 'cookie-parser'
import {authenticate as Auth} from './middlewares/auth.middleware.js'
import AuthRoute from './routes/auth/routes.js'
import profile from './routes/profile/route.js'
import path from 'path';

dotenv.config();
const app = express();
const frontendURL = process.env.FRONTEND_URL;
console.log(frontendURL)
if (!frontendURL) {
    throw new Error('FRONTEND_URL is missing');
}

app.use(cors({
    origin: [
        'http://localhost:5173',
        frontendURL
    ],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
    '/uploads',
    express.static(path.join(process.cwd(), 'uploads'))
);
const PORT = process.env.PORT || 3000;

app.use('/auth',AuthRoute)
app.use('/booking',Auth, Booking)
app.use('/bookings',Auth, Bookings)
app.use('/puja',Auth, Puja)
app.use('/csv',Auth, CSV)
app.use('/admin', Admin)
app.use(express.json({ limit: '10mb' }));

app.use(express.urlencoded({
    extended: true,
    limit: '5mb'
}));

app.use('/uploads', express.static('uploads'));

// Routes after middleware
app.use('/profile', profile);
app.use(errorMiddleware)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
