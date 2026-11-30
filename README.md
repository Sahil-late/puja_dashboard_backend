# 🛕 Puja Booking Dashboard – Backend

A RESTful backend application for the Puja Booking Dashboard, built using Node.js, Express.js, TypeScript, and MongoDB.

The backend handles application APIs, authentication, booking operations, database integration, and other administrative functionalities.

## 🔗 Related Projects

- **Frontend:** [puja_dashboard_frontend](https://github.com/Sahil-late/puja_dashboard_frontend)
- **Live Dashboard:** [View Application](https://pujadashboardfrontend.vercel.app)

## 🚀 Tech Stack

- Node.js
- Express.js 5
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Cookie Parser
- CORS
- Multer
- dotenv

## ✨ Features

- RESTful API architecture.
- Authentication using JWT.
- Password hashing using bcrypt.
- MongoDB database integration.
- Booking management APIs.
- Puja management APIs.
- Admin-related APIs.
- Profile management.
- CSV-related functionality.
- File uploads using Multer.
- Authentication middleware.
- Centralized error handling.

## 📂 Project Structure

```text
├── features/
├── lib/
├── middlewares/
├── models/
├── routes/
│   ├── admin/
│   ├── auth/
│   ├── booking/
│   ├── bookings/
│   ├── csv/
│   ├── profile/
│   └── puja/
├── uploads/
├── utils/
├── index.ts
├── package.json
└── tsconfig.json
```
## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sahil-late/puja_dashboard_backend.git
```
2. Navigate to the project
```bash
cd puja_dashboard_backend
```
4. Install dependencies
```bash
npm install
```
6. Configure environment variables
Create a .env file in the root directory.
```bash
PORT=3000
FRONTEND_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```
Verify the environment variable names against the actual backend configuration before running.
7. Start development server 
```bash
https://github.com/Sahil-late/puja_dashboard_backend.git
npm run dev
```
8. Build the project
```bash
npm run build
```
9. Start production server
```bash
npm start
```

## 🔌 API Route Groups

| Route | Description |
|---|---|
| `/auth` | Authentication |
| `/booking` | Individual booking operations |
| `/bookings` | Booking collection operations |
| `/puja` | Puja management |
| `/admin` | Admin operations |
| `/profile` | Profile management |
| `/csv` | CSV operations |

Refer to the source files under `routes/` for the exact endpoints, HTTP methods, request formats, and response structures.

## 🔐 Security

- JWT-based authentication.
- Password hashing with bcrypt.
- Authentication middleware.
- Environment-based configuration.
- CORS configuration.

## 🔗 Frontend Integration

This backend is designed to work with the React + TypeScript frontend.

**Frontend Repository:**

[puja_dashboard_frontend](https://github.com/Sahil-late/puja_dashboard_frontend)

## 👨‍💻 Developer

**Sahil Jayram Late**

Full Stack Developer | MERN Stack | Next.js

GitHub: [Sahil-late](https://github.com/Sahil-late)
