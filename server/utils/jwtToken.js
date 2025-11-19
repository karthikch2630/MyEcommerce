// utils/jwtToken.js
import jwt from "jsonwebtoken";

export const sendToken = (user, statusCode, res) => {
  const token = user.getJWTToken();
  const isProd = process.env.NODE_ENV === "production";

  const options = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/", // IMPORTANT
  };

  res.status(statusCode)
    .cookie("token", token, options)
    .json({
      success: true,
      user,
      token,
    });
};


// ------------------------------------------------------------------
// LOGOUT HELPER — MUST CLEAR COOKIE WITH SAME OPTIONS
// ------------------------------------------------------------------
export const clearTokenCookie = (res) => {
  const isProd = process.env.NODE_ENV === "production";

  res.cookie("token", "", {
    expires: new Date(0),
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/", // MUST MATCH LOGIN COOKIE
  });
};
