import express from "express";
import {
  registerUser,
  verifyEmail,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
  googleAuth,
  resendVerificationPIN,
  resendForgotPassword,
  updatePassword,
  getUserDetails,
  updateUserDetails,
  adminGetAllUsers,
  adminGetSingleUser,
  adminChangeUserRole,
  adminDeleteUser,
} from "../controller/userController.js";
import { roleBasedAccess, verifyUser } from "../middleware/userAuth.js";

const adminMiddleware = [verifyUser, roleBasedAccess("admin")];

// Create Express Router
const router = express.Router();

/* -----------------------------------------------
 * 🔐 AUTHENTICATION ROUTES
 * ---------------------------------------------*/

// ✅ Register a new user (with email verification)
router.post("/register", registerUser);

// ✅ Verify user's email with OTP/PIN
router.post("/verify-email", verifyEmail);

// ✅ Login user (email & password)
router.post("/login", loginUser);

// ✅ Login or Register using Google OAuth
router.post("/google-login", googleAuth);

// ✅ Logout user and clear cookies/session
router.post("/logout", logoutUser);

/* -----------------------------------------------
 * 🔑 PASSWORD MANAGEMENT ROUTES
 * ---------------------------------------------*/

// ✅ Request password reset (send reset link or PIN)
router.post("/forgot/password", forgotPassword);

// ✅ Reset password using token (from email link)
router.post("/password/reset/:token", resetPassword);

// ✅ Resend verification PIN (if user missed/deleted it)
router.post("/resend-verification-pin", resendVerificationPIN);

// ✅ Resend forgot password link/PIN
router.post("/resend-forgot-password", resendForgotPassword);

/* -----------------------------------------------
 * 👤 USER PROFILE ROUTES (Protected)
 * ---------------------------------------------*/

// ✅ Get logged-in user's details
router.get("/profile", verifyUser, getUserDetails);

// ✅ Update password for logged-in user
router.post("/profile/update-password", verifyUser, updatePassword);

//Update User Details
router.put("/profile/update-details", verifyUser, updateUserDetails);

//create Product r

/* -----------------------------------------------
 * 👤 Admin PROFILE ROUTES (Protected)
 * ---------------------------------------------*/

// ✅ Get all users (Admin)
router.get("/admin/all-users", ...adminMiddleware, adminGetAllUsers);

//Get Single User (Admin)
router.get("/admin/user/:id", ...adminMiddleware, adminGetSingleUser);

// ✅ Change User Role (Admin)
router.put("/admin/change-user-role/:id", ...adminMiddleware, adminChangeUserRole);

// ✅ Delete User (Admin)
router.delete("/admin/delete-user/:id", ...adminMiddleware, adminDeleteUser);

/* -----------------------------------------------
 * 🚀 EXPORT ROUTER
 * ---------------------------------------------*/
export default router;
