import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getProfile, updateProfile, updatePassword } from "../controllers/authController.js";

const router = express.Router();

// GET Profile
router.get("/", protect, getProfile);

// UPDATE Name / Email
router.put("/", protect, updateProfile);

// UPDATE Password
router.put("/password", protect, updatePassword);

export default router;