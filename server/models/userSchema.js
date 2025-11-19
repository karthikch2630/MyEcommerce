import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter your name"],
      trim: true,
      maxLength: [30, "Name cannot exceed 30 characters"],
    },

    email: {
      type: String,
      required: [true, "Please enter your email"],
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, "Please enter a valid email"],
    },

    password: {
      type: String,
      minLength: [8, "Password must be at least 8 characters"],
      select: false,
    },

    avatar: {
      public_id: {
        type: String,
        default: "default_avatar",
      },
      url: {
        type: String,
        default: "https://i.ibb.co/YW4KHRz/default-user-image.png",
      },
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    isVerified: { type: Boolean, default: false },

    verificationPIN: { type: String, select: false },
    pinExpires: { type: Date, select: false },

    googleId: { type: String, unique: true, sparse: true },
    isGoogleAccount: { type: Boolean, default: false },

    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  { timestamps: true }
);

// ---------------------------------------------
// 🔐 Password hashing
// ---------------------------------------------
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
});

// ---------------------------------------------
// 🔐 Generate JWT Token
// ---------------------------------------------
userSchema.methods.getJWTToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// ---------------------------------------------
// 🔐 Compare password
// ---------------------------------------------
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// ---------------------------------------------
// 🔐 Generate Reset Password Token (FIX ADDED)
// ---------------------------------------------
userSchema.methods.generateResetPasswordToken = function () {
  // Generate raw token
  const resetToken = crypto.randomBytes(20).toString("hex");

  // Hash token and save to DB
  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  // Expire in 15 minutes
  this.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

  return resetToken;
};

export default mongoose.model("User", userSchema);
