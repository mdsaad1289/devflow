import { Router } from "express";
import { register, login, refreshToken, logout } from "../controllers/auth.controller";
import { validateRegister, validateLogin } from "../validators/auth.validator";

const router = Router();

/**
 * POST /api/auth/register
 * POST /api/auth/login
 * POST /api/auth/refresh
 * POST /api/auth/logout
 */
router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.post("/refresh", refreshToken);
router.post("/logout", logout);

export default router;
