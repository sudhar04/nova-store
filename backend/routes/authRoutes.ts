import { Router } from "express";

import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "../controllers/authController";

import authenticateToken from "../middleware/authMiddleware";

const router = Router();

// POST /api/auth/register
router.post("/register", registerUser);

// POST /api/auth/login
router.post("/login", loginUser);

// GET /api/auth/me (protected)
router.get("/me", authenticateToken, getCurrentUser);

export default router;
