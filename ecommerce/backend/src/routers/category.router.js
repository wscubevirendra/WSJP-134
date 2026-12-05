import { Router } from "express";
import { create, deleteById, read, readById, statusUpdate, updateById } from "../controllers/category.controller.js";
const router = Router();
import { protect, authorize } from "../middleware/auth.js";

router.post("/create", protect, authorize("admin", "superadmin"), create);
//public api
router.get("/", read);
router.get("/:id", protect, authorize("admin", "superadmin"), readById);
router.delete("/delete/:id", protect, authorize("admin", "superadmin"), deleteById);
router.patch("/status-update/:id", protect, authorize("admin", "superadmin"), statusUpdate);
router.put("/update/:id", protect, authorize("admin", "superadmin"), updateById);


export default router