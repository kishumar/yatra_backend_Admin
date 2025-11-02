

// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";
// import crypto from "crypto";

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: [true, "Name is required"],
//     },
//     email: {
//       type: String,
//       required: [true, "Email is required"],
//       unique: true,
//       lowercase: true,
//     },
//     password: {
//       type: String,
//       required: [true, "Password is required"],
//       minlength: 6,
//     },
//     role: {
//       type: String,
//       enum: ["admin", "superadmin"],
//       default: "admin",
//     },

//     // ✅ Forgot / Reset password fields
//     resetOTP: String,
//     resetOTPExpire: Date,
//   },
//   { timestamps: true }
// );

// // 🔐 Encrypt password before save
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });

// // Compare password for login
// userSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// // Generate OTP for reset password
// userSchema.methods.generateResetOTP = function () {
//   const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
//   this.resetOTP = otp;
//   this.resetOTPExpire = Date.now() + 10 * 60 * 1000; // valid 10 minutes
//   return otp;
// };

// const User = mongoose.model("User", userSchema);
// export default User;






import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    // role: { type: String, enum: ["admin", "superadmin"], default: "admin" },
    securityQuestion: { type: String, required: true },
    securityAnswer: { type: String, required: true }, // hashed answer
  },
  { timestamps: true }
);

// Hash password & securityAnswer
userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  if (this.isModified("securityAnswer")) {
    const salt = await bcrypt.genSalt(10);
    this.securityAnswer = await bcrypt.hash(this.securityAnswer, salt);
  }
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.matchSecurityAnswer = async function (enteredAnswer) {
  return await bcrypt.compare(enteredAnswer, this.securityAnswer);
};

const User = mongoose.model("User", userSchema);
export default User;
