import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";

async function protect(req, res, next) {
    //custom middleware to protect routes
    //step 1:get the token from the request 
    const token = req.cookies.token || null;
    console.log(token,"token from cookies")
    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized" })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded,"decoded token")
    if (!decoded) {
        return res.status(401).json({ success: false, message: "Invalid token" })
    }

    const user = await UserModel.findById(decoded._id).select("-password -otp -otp_expiry");

    if (!user) {
        return res.status(401).json({ success: false, message: "User not found" })
    }
    req.user = user;
    next();

}

const authorize = (...roles) => {
    //["admin","superadmin"]
    return (req, res, next) => {
        console.log(roles, "user role in authorize middleware");
        if (!roles.includes(req.user.role)) {
            //role---user
            return res.status(403).json({ success: false, message: "Forbidden" });
        }
        next();
    };
};

export { protect, authorize };