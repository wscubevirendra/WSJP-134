
import express from "express";
import {
    add,
    read,
    update,
    remove,
    clear,
    merge
} from "../controllers/cart.controller.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/add", protect, add);
router.get("/", protect, read);
router.put("/update/:productId", protect, update);
router.delete("/remove/:productId", protect, remove);
router.delete("/clear", protect, clear);
router.post("/merge", protect, merge);

export default router;
