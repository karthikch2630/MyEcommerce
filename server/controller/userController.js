import handleAsyncError from "../middleware/handleAsyncError.js";
import HandleError from "../utils/handleError.js";
import User from "../models/userSchema.js";
import { sendToken,clearTokenCookie } from "../utils/jwtToken.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from "crypto";
import { OAuth2Client } from "google-auth-library";
// import * as cloudinary from 'cloudinary';



// ------------------------------------------
// REGISTER USER + SEND EMAIL PIN
// ------------------------------------------
export const registerUser = handleAsyncError(async (req, res, next) => {
    const { name, email, password } = req.body;

    const user = await User.create({
        name,
        email,
        password,
        isVerified: false,
    });

    // Generate 6-digit PIN
    const pin = Math.floor(100000 + Math.random() * 900000).toString();

    // Hash and save the PIN
    user.verificationPIN = crypto.createHash("sha256").update(pin).digest("hex");
    user.pinExpires = Date.now() + 15 * 60 * 1000; // 15 min
    await user.save({ validateBeforeSave: false });

    const message = `Your verification PIN is: ${pin}. It expires in 15 minutes.`;

    try {
        await sendEmail({
            email: user.email,
            subject: "Verify your email address",
            message,
        });

        res.status(201).json({
            success: true,
            message: `Verification PIN sent to ${user.email}`,
        });
    } catch (error) {
        user.verificationPIN = undefined;
        user.pinExpires = undefined;
        await user.save({ validateBeforeSave: false });

        return next(new HandleError("Failed to send verification email", 500));
    }
});

// ------------------------------------------
// VERIFY EMAIL + ACTIVATE ACCOUNT
// ------------------------------------------
export const verifyEmail = handleAsyncError(async (req, res, next) => {
    const { email, pin } = req.body;

    if (!email || !pin) {
        return next(new HandleError("Email and PIN are required", 400));
    }

    // Fetch user with hidden fields
    const user = await User.findOne({ email }).select(
        "+verificationPIN +pinExpires"
    );

    if (!user) {
        return next(new HandleError("User not found", 404));
    }

    // Check expiry
    if (!user.pinExpires || user.pinExpires < Date.now()) {
        return next(new HandleError("PIN expired", 400));
    }

    // Compare hashed pin
    const hashedPin = crypto.createHash("sha256").update(pin).digest("hex");

    if (hashedPin !== user.verificationPIN) {
        return next(new HandleError("Invalid PIN", 400));
    }

    // Mark user verified
    user.isVerified = true;
    user.verificationPIN = undefined;
    user.pinExpires = undefined;
    await user.save({ validateBeforeSave: false });

    // Send token & login
    sendToken(user, 200, res);
});

// ------------------------------------------
// RESEND VERIFICATION PIN
// ------------------------------------------
export const resendVerificationPIN = handleAsyncError(async (req, res, next) => {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) return next(new HandleError("User not found", 404));
    if (user.isVerified)
        return next(new HandleError("Email is already verified", 400));

    const pin = Math.floor(100000 + Math.random() * 900000).toString();

    user.verificationPIN = crypto.createHash("sha256").update(pin).digest("hex");
    user.pinExpires = Date.now() + 15 * 60 * 1000;
    await user.save({ validateBeforeSave: false });

    const message = `Your new email verification PIN is: ${pin}.`;

    try {
        await sendEmail({
            email: user.email,
            subject: "Your new verification PIN",
            message,
        });

        res.status(200).json({
            success: true,
            message: `New PIN sent to ${user.email}`,
        });
    } catch (error) {
        return next(new HandleError("Failed to resend PIN", 500));
    }
});


// ✅ Google OAuth Login
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleAuth = handleAsyncError(async (req, res, next) => {
    const { idToken } = req.body;

    if (!idToken) {
        return next(new HandleError("Google idToken is required", 400));
    }

    // Verify token with Google
    let payload;
    try {
        const ticket = await client.verifyIdToken({
            idToken,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        payload = ticket.getPayload();
    } catch (err) {
        return next(new HandleError("Invalid Google token", 401));
    }

    const { email, email_verified, name, picture, sub: googleId } = payload;

    if (!email_verified) {
        return next(new HandleError("Google email not verified", 400));
    }

    // Check if user exists
    let user = await User.findOne({ email });

    if (user) {
        // If user exists but is not a Google account, update
        if (!user.isGoogleAccount) {
            user.isGoogleAccount = true;
            user.googleId = googleId;
            user.isVerified = true;
            await user.save({ validateBeforeSave: false });
        }
    } else {
        // Create new user
        user = await User.create({
            name,
            email,
            googleId,
            isVerified: true,
            isGoogleAccount: true,
            avatar: {
                public_id: "google_avatar",
                url: picture || "default_avatar_url",
            },
            password: Math.random().toString(36).slice(-8), // Random hashed password
        });
    }

    // Send JWT token to client
    sendToken(user, 200, res);
});


// ✅ Login User
export const loginUser = handleAsyncError(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new HandleError("Please enter email and password", 400));
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        return next(new HandleError("Invalid email or password", 401));
    }

    const isPasswordMatched = await user.comparePassword(password);

    if (!isPasswordMatched) {
        return next(new HandleError("Invalid email or password", 401));
    }

    sendToken(user, 200, res);
});

// ✅ Logout User
export const logoutUser = handleAsyncError(async (req, res, next) => {
  const isProd = process.env.NODE_ENV === "production";

  res.clearCookie("token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/", // MUST MATCH LOGIN COOKIE EXACTLY
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});




export const forgotPassword = handleAsyncError(async (req, res, next) => {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return next(new HandleError("User Not Found with this email", 404));
    }

    let resetToken;
    try {
        resetToken = user.generateResetPasswordToken();
        await user.save({ validateBeforeSave: false });
    } catch (error) {
        return next(new HandleError(error.message, 500));
    }

    const resetURL = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;

    const message = `
Hello ${user.name || "User"},

We received a request to reset your password for your Ribbon & Laces account.

To reset your password, click the link below:

🔗 ${resetURL}

This link is valid for 15 minutes. If you did not request this, ignore this email.
`;

    try {
        await sendEmail({
            email: user.email,
            subject: `Ribbon & Laces Password Recovery`,
            message,
        });

        res.status(200).json({
            success: true,
            message: `Email sent to ${user.email} successfully`,
        });
    } catch (error) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save({ validateBeforeSave: false });
        return next(new HandleError(error.message, 500));
    }
});



export const resetPassword = handleAsyncError(async (req, res, next) => {
    const { token } = req.params;

    const { password, confirmPassword } = req.body;

    if (!password || !confirmPassword) {
        return next(new HandleError("Password and Confirm Password are required", 400));
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
        return next(new HandleError("Invalid or expired token", 400));
    }

    if (password !== confirmPassword) {
        return next(new HandleError("Passwords do not match", 400));
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    sendToken(user, 200, res);
});


// ✅ Resend Forgot Password Email
export const resendForgotPassword = handleAsyncError(async (req, res, next) => {
    const { email } = req.body;

    if (!email) return next(new HandleError("Email is required", 400));

    const user = await User.findOne({ email });
    if (!user) return next(new HandleError("User not found", 404));

    // Generate password reset token
    const resetToken = user.generateResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    const resetPasswordUrl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;
    const message = `You requested a password reset. Click here to reset your password:\n\n${resetPasswordUrl}\n\nIf you did not request this, please ignore this email.`;

    try {
        await sendEmail({ email: user.email, subject: "Password Reset Request", message });
        res.status(200).json({ success: true, message: `Password reset link sent to ${user.email}` });
    } catch (error) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save({ validateBeforeSave: false });
        return next(new HandleError("Email could not be sent", 500));
    }
});


//Get User Details
export const getUserDetails = handleAsyncError(async (req, res, next) => {
    const user = await User.findById(req.user.id);

    res.status(200).json({
        success: true,
        user,
    });
});

// profile Update Password (Logged in User) 
export const updatePassword = handleAsyncError(async (req, res, next) => {
    const user = await User.findById(req.user.id).select("+password");

    const isPasswordMatched = await user.comparePassword(req.body.oldPassword);

    if (!isPasswordMatched) {
        return next(new HandleError("Old password is incorrect", 400));
    }

    if (req.body.newPassword !== req.body.confirmPassword) {
        return next(new HandleError("Passwords do not match", 400));
    }

    user.password = req.body.newPassword;

    await user.save();

    sendToken(user, 200, res);
});

//Profile Update User Details (Logged in User)
export const updateUserDetails = handleAsyncError(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email,
    };

    await User.findByIdAndUpdate(req.user.id, newUserData, {
        new: true,
        runValidators: true,
    });

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: newUserData,
    });
});

// //Update profile picture 
// export const updateProfilePicture = handleAsyncError(async (req, res, next) => {
//     const user = await User.findById(req.user.id);

//     if (!user) {
//         return next(new HandleError("User not found", 404));
//     }

//     // Delete old avatar if exists
//     if (user.avatar && user.avatar.public_id) {
//         await cloudinary.v2.uploader.destroy(user.avatar.public_id);
//     }

//     // Upload new avatar
//     const result = await cloudinary.v2.uploader.upload(req.body.avatar, {
//         folder: "avatars",
//         width: 150,
//         crop: "scale",
//     });

//     user.avatar = {
//         public_id: result.public_id,
//         url: result.secure_url,
//     };

//     await user.save();

//     res.status(200).json({
//         success: true,
//         message: "Profile picture updated successfully",
//         user,
//     });
// });


//Admin - Get All Users
export const adminGetAllUsers = handleAsyncError(async (req, res, next) => {
    const users = await User.find();
    res.status(200).json({
        success: true,
        message: "Admin Users fetched successfully",
        users,
    });
});

// Get single user by ID (Admin)
export const adminGetSingleUser = handleAsyncError(async (req, res, next) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return next(new HandleError("User not found", 404));
    }

    res.status(200).json({
        success: true,
        message: "User fetched successfully",
        user,
    });
});

//Admin - Change User Role
export const adminChangeUserRole = handleAsyncError(async (req, res, next) => {
    const newUserData = {
        role: req.body.role,
    };

    await User.findByIdAndUpdate(req.params.id, newUserData, {
        new: true,
        runValidators: true,
    });

    res.status(200).json({
        success: true,
        message: "User role updated successfully",
        user: newUserData,
    });
});

//Admin - Delete User
export const adminDeleteUser = handleAsyncError(async (req, res, next) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return next(new HandleError("User not found", 404));
    }

    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({
        success: true,
        message: "User deleted successfully",
    });
});

// //Creating And Updating the Reviews of the Product
// export const createProductReview = handleAsyncError(async (req, res, next) => {
//     const { rating, comment, productId } = req.body;

//     const review = {
//         user: req.user._id,
//         name: req.user.name,
//         rating: Number(rating),
//         comment,
//     };

//     const product = await Product.findById(productId);

//     const isReviewed = product.reviews.find(
//         (rev) => rev.user.toString() === req.user._id.toString()
//     );

//     if (isReviewed) {
//         product.reviews.forEach((rev) => {
//             if (rev.user.toString() === req.user._id.toString())
//                 (rev.rating = rating), (rev.comment = comment);
//         });
//     } else {
//         product.reviews.push(review);
//         product.numOfReviews = product.reviews.length;
//     }

//     let avg = 0;

//     product.reviews.forEach((rev) => {
//         avg += rev.rating;
//     });

//     product.ratings = avg / product.reviews.length;

//     await product.save({ validateBeforeSave: false });

//     res.status(200).json({
//         success: true,
//         message: "Review added successfully",
//     });
// });

// //Update the review only admin can do this
// export const updateReview = handleAsyncError(async (req, res, next) => {
//     const { rating, comment, productId } = req.body;
//     const product = await Product.findById(productId);

//     const review = product.reviews.find(
//         (rev) => rev.user.toString() === req.user._id.toString()
//     );

//     if (!review) {
//         return next(new HandleError("Review not found", 404));
//     }

//     review.rating = rating;
//     review.comment = comment;

//     await product.save({ validateBeforeSave: false });

//     res.status(200).json({
//         success: true,
//         message: "Review updated successfully",
//     });

// });



// // ✅ Create Review — Only if user purchased the product
// export const createReviewForPurchasedProduct = handleAsyncError(async (req, res, next) => {
//     const { rating, comment, productId } = req.body;

//     // 1️⃣ Check that all fields are provided
//     if (!rating || !comment || !productId) {
//         return next(new HandleError("Please provide rating, comment, and productId", 400));
//     }

//     // 2️⃣ Find if the user has purchased this product
//     const order = await Order.findOne({
//         user: req.user._id,
//         "orderItems.product": productId,
//         orderStatus: "Delivered", // optional filter
//     });

//     if (!order) {
//         return next(
//             new HandleError("You can only review products you have purchased", 403)
//         );
//     }

//     // 3️⃣ Find the product
//     const product = await Product.findById(productId);

//     if (!product) {
//         return next(new HandleError("Product not found", 404));
//     }

//     // 4️⃣ Check if user already reviewed
//     const isReviewed = product.reviews.find(
//         (rev) => rev.user.toString() === req.user._id.toString()
//     );

//     if (isReviewed) {
//         // Update existing review
//         product.reviews.forEach((rev) => {
//             if (rev.user.toString() === req.user._id.toString()) {
//                 rev.rating = rating;
//                 rev.comment = comment;
//             }
//         });
//     } else {
//         // Add new review
//         const review = {
//             user: req.user._id,
//             name: req.user.name,
//             rating: Number(rating),
//             comment,
//         };
//         product.reviews.push(review);
//     }

//     // 5️⃣ Recalculate average rating
//     const totalRatings = product.reviews.reduce((acc, item) => acc + item.rating, 0);
//     product.ratings = totalRatings / product.reviews.length;

//     // 6️⃣ Save product
//     await product.save({ validateBeforeSave: false });

//     res.status(200).json({
//         success: true,
//         message: isReviewed ? "Review updated successfully" : "Review added successfully",
//         reviews: product.reviews,
//     });
// });
