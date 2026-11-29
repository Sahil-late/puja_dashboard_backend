import mongoose, { Schema, Document } from 'mongoose';

const LoginSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "Admin"
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    }, profilePic: {
      type: String,
      default: '/uploads/profiles/admin.png'
    },
    admin: {
      type: Boolean,
      default: false
    }
  }
);



export const Login = mongoose.models.PujaLogin || mongoose.model('PujaLogin', LoginSchema)