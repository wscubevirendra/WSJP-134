
import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 6,
        },

        phone: {
            type: String,
            trim: true,
            default: "",
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },

        status: {
            type: Boolean,
            default: true,
        },
        isVerified: {
            type: Boolean,
            default: false,
        }, otp: {
            type: String,
            default: null,
        },

        otpExpire: {
            type: Date,
            default: null,
        },

        address: [
            {
                fullName: String,
                phone: String,
                addressLine: String,
                city: String,
                state: String,
                country: {
                    type: String,
                    default: "India",
                },
                pincode: String,
                isDefault: {
                    type: Boolean,
                    default: false,
                },
            },
        ],
    },
    {
        timestamps: true,
    }
);


const UserModel = mongoose.model("User", userSchema);

export default UserModel;
