import { Router } from "express";

import {
  createOrder,
  getMyOrders,
} from "../controllers/orderController.js";

import authenticateToken from "../middleware/authMiddleware.js";

const router = Router();

// All order routes require a valid JWT.
router.post("/", authenticateToken, createOrder);
router.get("/my-orders", authenticateToken, getMyOrders);

export default router;

