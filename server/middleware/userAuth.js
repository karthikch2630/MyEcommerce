import handleAsyncError from "./handleAsyncError.js";
import jwt from "jsonwebtoken";
import User from "../models/userSchema.js";
import HandleError from "../utils/handleError.js"; // Custom Error Class

export const verifyUser = handleAsyncError(async (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return next(new HandleError("Unauthorized: No token provided", 401));
  }

  try {
    const decodedData = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decodedData.id);

    if (!req.user) {
      return next(new HandleError("Unauthorized: User not found", 404));
    }

    next();
  } catch (error) {
    return next(new HandleError("Unauthorized: Invalid or expired token", 403));
  }
});

export const roleBasedAccess = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new HandleError("Forbidden: You don't have permission", 403));
    }
    next();
  };
};
