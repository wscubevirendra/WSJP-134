import UserModel from "../models/user.model.js";
import Cryptr from "cryptr"
const cryptr = new Cryptr(process.env.SECRET_KEY);
import { sendEmail } from "../utils/email.service.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All field are required",
                success: false
            })
        }

        const user = await UserModel.findOne({ email });
        if (user) {
            return res.status(409).json({
                message: "user account already exist ",
                success: false
            })
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const otpExpire = Date.now() + 2 * 60 * 1000

        const encPass = cryptr.encrypt(password)
        await sendEmail({
            to: email,
            type: "otp",
            data: {
                otp: otp,
            },
        });

        await UserModel.create({ name, password: encPass, email, otp, otpExpire });
        res.status(201).json({
            message: "User account create successfully",
            success: true
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })
    }
}

export const authMe = async (req, res) => {
    try {
        const user = req.user; // Assuming the protect middleware sets req.user
        res.status(200).json({
            success: true,
            message: "User authenticated successfully",
            user
        });
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })
    }
}


export const changeUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        // Allowed roles
        const allowedRoles = ["user", "admin", "superadmin"];

        // Validate role
        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role"
            });
        }

        // Find user
        const user = await UserModel.findById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Prevent changing own role
        if (req.user._id.toString() === id) {
            return res.status(403).json({
                success: false,
                message: "You cannot change your own role"
            });
        }

        // Update role
        user.role = role;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "User role updated successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            path: "/"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successfully"
        });

    } catch (error) {
        console.error("Logout Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "All field are required",
                success: false
            })
        }
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(409).json({
                message: "user account already exist ",
                success: false
            })
        }
        //dxasdsadsadsadasdadsaedaweqe2q3---123456

        const decryptPassword = cryptr.decrypt(user.password)

        if (password !== decryptPassword) {
            return res.status(409).json({
                message: "Incorrect password ",
                success: false
            })
        }
        //create JWT token
        const token = jwt.sign({ _id: user._id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: '24d' });

        // Set a cookie with security and expiration options
        res.cookie('token', token, {
            maxAge: 24 * 60 * 60 * 1000, // 1 day in milliseconds
            httpOnly: true,              // Prevents client-side JS access (mitigates XSS)
            secure: true,                // Sends cookie only over HTTPS
            sameSite: 'strict'           // Controls cross-site request behavior
        });

        res.status(200).json({
            message: "User login successfully",
            success: true
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })
    }
}

export const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        // Validate input
        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required"
            });
        }

        // Find user
        const user = await UserModel.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check already verified
        if (user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "Account already verified"
            });
        }

        // Check OTP exists
        if (!user.otp || !user.otpExpire) {
            return res.status(400).json({
                success: false,
                message: "OTP not found. Please request a new OTP"
            });
        }

        // Check OTP expiration  4.45 <4.44
        if (user.otpExpire < new Date()) {
            return res.status(400).json({
                success: false,
                message: "OTP expired. Please request a new OTP"
            });
        }



        // Compare OTP
        if (user.otp !== String(otp)) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // Verify user and clear OTP
        user.isVerified = true;
        user.otp = null;
        user.otpExpire = null;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Account verified successfully"
        });

    } catch (error) {
        console.error("Verify OTP Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const read = async (req, res) => {
    try {
        const users = await UserModel.find();

        res.status(200).json({
            message: "User Data Fetched",
            success: true,
            users
        })

    } catch (error) {
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })
    }
}

export const readById = async (req, res) => {
    try {

        const id = req.params.id
        const user = await UserModel.findById({ _id: id });
        if (!user) {
            return res.status(401).json({
                message: "No Data Found",
                success: false
            })
        }
        res.status(200).json({
            message: "User Data Fetched",
            success: true,
            user
        })


    } catch (error) {
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })
    }
}

