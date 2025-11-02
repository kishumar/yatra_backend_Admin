 import User from "../models/userModel.js";
import jwt from "jsonwebtoken";
import { sendOtpEmail } from "../utils/email.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";



// Generate JWT token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// ✅ Register Controller
export const registerUser = async (req, res) => {
  try {
    // const { name, email, password, role, securityQuestion, securityAnswer } = req.body;
const { name, email, password,  securityQuestion, securityAnswer } = req.body;  

    // if (!name || !email || !password || !role || !securityQuestion || !securityAnswer)
    if (!name || !email || !password  || !securityQuestion || !securityAnswer)
      return res.status(400).json({ message: "All fields are required" });

    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    // const user = await User.create({ name, email, password, role,securityQuestion,
    //   securityAnswer,
    //  });
    const user = await User.create({ name, email, password,securityQuestion,
      securityAnswer,
     });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        // role: user.role,
      },
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Login Controller
export const loginUser = async (req, res) => {
  try {
    // const { email, password, role } = req.body;
      const { email, password,  } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const isPasswordMatch = await user.matchPassword(password);

    if (!isPasswordMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    // Ensure role matches
    // if (user.role !== role)
    //   return res.status(403).json({
    //     message: `You are not authorized to login as ${role}`,
    //   });


       const token = generateToken(user._id, user.role);

    //  Send token as cookie
    res.cookie("token", token, {
      httpOnly: true, // prevents client-side JS access
      secure: false, // change to true in production with HTTPS
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

     
    

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        // role: user.role,
      },
      // token: generateToken(user._id, user.role),
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};







// Forgot Password - verify question and answer
 

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found with this email" });
    }

    // If you're using security questions instead of OTP:
    res.status(200).json({
      message: "User found",
      question: user.securityQuestion
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};



// Reset Password
export const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.password = newPassword;
    await user.save();

    res.json({ message: "Password reset successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// LOGOUT USER
export const logoutUser = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0), // instantly expire the cookie
      sameSite: "strict",
      secure: false, // change to true if using HTTPS
    });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Get Logged-In User Profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password -securityAnswer");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Update Name / Email
export const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (email) user.email = email;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Update Password
export const updatePassword = async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) return res.status(400).json({ message: "Password required" });

    const user = await User.findById(req.user._id);
    user.password = password; // hashing auto from schema
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};