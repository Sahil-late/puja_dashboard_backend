import { Login } from '../../models/admin.js'
import bcrypt from 'bcrypt'
import connectDB from '../../lib/connectDB.js'
import { generateAccessToken, generateRefreshToken } from '../../utils/tokens.js'

export const addAdminServ = async (email: string, password: string, admin: boolean) => {
    try {
        await connectDB();

        // const Auth = await Login.findOne({ _id: id });

        // if (!Auth.admin) {
        //     return {
        //         status: 400,
        //         msg: 'you cant do this sorry'
        //     };
        // }
        const exists = await Login.findOne({ email });

        if (exists) {
            return {
                status: 400,
                msg: 'Admin Already Exists'
            };
        }

        // Hash password
        const hashPass = await bcrypt.hash(password, 10);

        // Create admin
        await Login.create({
            email,
            password: hashPass,
            admin
        });


        return {
            status: 201,
            msg: 'Admin Created Successfully',
        };
    } catch (err) {
        return {
            status: 500,
            msg: err
        }
    }
}

export const loginAdminServ = async (email: string, password: string) => {
    try {
        await connectDB()
        const admin = await Login.findOne({
            email
        }, { email: 1, password: 1 })

        if (!admin) {
            return {
                msg: 'Invalid email or password',
                status: 401
            }
        }

        const isValid = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isValid) {
            return {
                msg: 'Invalid email or password',
                status: 401
            }
        }

        const accessToken = generateAccessToken(admin.id);
        const refreshToken = generateRefreshToken(admin.id);

        return {
            status: 201,
            msg: 'login successfully',
            tokens: { accessToken, refreshToken },
            location: '/dashboard'
        };

    } catch (error) {
        return {
            msg: error,
            status: 500
        }
    }
}




export const updateProfileServ = async (name: string, id: string, file: any) => {
    try {

        if (!name?.trim()) {
            return {
                msg: 'Name is required',
                status: 400
            }
        }

        const admin = await Login.findById(id);

        if (!admin) {
            return {
                msg: 'Admin not found',
                status: 404
            }
        }

        if (!admin.admin) {
            return {
                status: 400,
                msg: 'you cant do this sorry'
            };
        }

        admin.name = name.trim();

        if (file) {
            admin.profilePic = `/uploads/profiles/${file.filename}`;
        }

        await admin.save();

        return {
            msg: 'Profile updated successfully',
            profile: {
                name: admin.name,
                email: admin.email,
                profilePic: admin.profilePic
            },
            status: 200
        }

    } catch (error) {
        return {
            msg: 'Something went wrong',
            status: 500
        }
    }
};


export const ProfileServ = async (id: string) => {
    try {
        await connectDB();

        const data = await Login.findById(id);

        if (!data) {
            return {
                status: 400,
                msg: 'Admin not found'
            };
        }

        return {
            status: 200,
            msg: 'Admin details fetched Successfully',
            profile: data
        };

    } catch (err) {
        return {
            status: 500,
            msg: err
        }
    }
}


export const changePasswordServ = async (id: string, password: string) => {
    try {
        await connectDB();

        const Auth = await Login.findOne({ _id: id });
        console.log(Auth.dmin);

        if (!Auth.admin) {
            return {
                status: 400,
                msg: 'You do not have permission to change password'
            };
        }

        const update = await Login.updateOne({ _id: id }, {
            $set: {
                password
            }
        });

        return {
            status: 200,
            msg: 'Password changed successfully',
            profile: update
        };

    } catch (err) {
        return {
            status: 500,
            msg: err
        }
    }
}
