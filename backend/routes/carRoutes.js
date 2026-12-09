import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protectAdmin } from "../middleware/authMiddleware.js";

import {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
} from "../controllers/carController.js";

const router = express.Router();

// Public routes (Clients can only view cars)
router.get("/", getCars);
router.get("/:id", getCarById);

// Admin-only routes (Add, Edit, Delete)
router.post("/", protectAdmin, upload.array("images", 10), createCar);
router.put("/:id", protectAdmin, upload.array("images", 10), updateCar);
router.delete("/:id", protectAdmin, deleteCar);

export default router;
