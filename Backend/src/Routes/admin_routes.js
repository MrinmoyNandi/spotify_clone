import { Router } from "express";
import { createSong } from "../controllers/admin_controller.js";
import { protectRoute, requireAdmin } from "../Middleware/auth_middleware.js";
const router = Router();

router.post("/", protectRoute, requireAdmin, createSong);


export default router;