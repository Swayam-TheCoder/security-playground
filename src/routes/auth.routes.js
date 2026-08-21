import express from "express";
import { getMeController, loginController, refreshController, signupController } from "../controllers/auth.controller.js"
import { authenticate } from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/signup", signupController);
router.post("/login", loginController);
router.get("/me", authenticate, getMeController);
router.post("/refresh", refreshController);

export default router;
