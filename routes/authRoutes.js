 import express from "express";
import { registerUser, loginUser ,logoutUser} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
// import {  getSecurityQuestion, resetPasswordWithSecurityAnswer } from "../controllers/authController.js";
import { getMe } from "../controllers/authController.js";
import { forgotPassword, resetPassword } from "../controllers/authController.js";
const router = express.Router();

// Public Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.post("/logout", protect, logoutUser);
 


// POST /api/auth/forgot-password
router.post("/forgot-password", forgotPassword);

// POST /api/auth/reset-password
router.post("/reset-password", resetPassword);


router.get("/check", protect, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});
// router.get("/me", protect, async (req, res) => {
//   try {
//     res.status(200).json({
//       name: req.user.name,
//       email: req.user.email,
//       role: req.user.role,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error fetching user info" });
//   }
// });

 
export default router;
