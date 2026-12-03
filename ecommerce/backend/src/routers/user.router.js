import { Router } from "express";
import { register, read, readById, login, verifyOTP } from "../controllers/user.controller.js";
const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/", read);
router.get("/:id", readById);
router.post("/verify-otp", verifyOTP);

export default router