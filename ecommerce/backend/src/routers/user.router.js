import { Router } from "express";
import { register, read, readById, login, verifyOTP, authMe, logout,changeUserRole } from "../controllers/user.controller.js";
const router = Router();
import { protect, authorize } from "../middleware/auth.js";

router.get("/logout", protect, logout);
router.post("/register", register);
router.post("/login", login);
router.get("/", protect, authorize("admin", "superadmin"), read);
router.get("/:id", protect, authorize("admin", "superadmin"), readById);
router.post("/verify-otp", verifyOTP);
router.get("/auth/me", protect, authMe);
router.put("/change-role/:id", protect, authorize("superadmin"), changeUserRole);


export default router