import handleAsyncError from "../middleware/handleAsyncError.js";
import HandleError from "../utils/handleError.js";
import User from "../models/userSchema.js";
import { sendToken } from "../utils/jwtToken.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from "crypto";
import { OAuth2Client } from "google-auth-library";
// import * as cloudinary from 'cloudinary';



// ✅ Register User with email verification
export const registerUser = handleAsyncError(async (req, res, next) => {
    const { name, email, password } = req.body;

    // 1️⃣ Create user
    const user = await User.create({
        name,
        email,
        password,
        avatar: {
            public_id: "sample_id",
            url: "sample_url"
        },
        isVerified: false
    });

    // 2️⃣ Generate 6-digit PIN
    const pin = Math.floor(100000 + Math.random() * 900000).toString();

    // 3️⃣ Hash the PIN and save with expiry (15 mins)
    user.verificationPIN = crypto.createHash("sha256").update(pin).digest("hex");
    user.pinExpires = Date.now() + 15 * 60 * 1000; // 15 minutes
    await user.save({ validateBeforeSave: false });

    // 4️⃣ Prepare email message
    const message = `
Hello ${user.name || "User"},

Thank you for registering with Bridge Gap Hospitals.

Please use the following 6-digit PIN to verify your email address:

🔢 ${pin}

This PIN is valid for 15 minutes. Do not share it with anyone.

If you did not register, you can safely ignore this email.

Thank you,  
Bridge Gap Hospitals Support Team
`;

    // 5️⃣ Send email
    try {
        await sendEmail({
            email: user.email,
            subject: "Verify your email address",
            message,
        });

        res.status(201).json({
            success: true,
            message: `User registered successfully. A verification PIN has been sent to ${user.email}`,
        });
    } catch (error) {
        user.verificationPIN = undefined;
        user.pinExpires = undefined;
        await user.save({ validateBeforeSave: false });
        return next(new HandleError(`Failed to send email: ${error.message}`, 500));
    }
});


// ✅ Verify Email 
export const verifyEmail = handleAsyncError(async (req, res, next) => {
    const { email, pin } = req.body;

    if (!email || !pin) {
        return next(new HandleError("Email and PIN are required", 400));
    }

    // Hash the provided PIN to compare with stored hash
    const hashedPin = crypto.createHash("sha256").update(pin).digest("hex");

    // Find user with matching email and valid PIN
    const user = await User.findOne({
        email,
        verificationPIN: hashedPin,
        pinExpires: { $gt: Date.now() },
    });

    if (!user) {
        return next(new HandleError("Invalid or expired PIN", 400));
    }

    // Mark user as verified
    user.isVerified = true;
    user.verificationPIN = undefined;
    user.pinExpires = undefined;

    await user.save({ validateBeforeSave: false });

    // Optionally, send JWT token after verification
    sendToken(user, 200, res);
});

// ✅ Resend Verification PIN
// Generate 6-digit PIN
const generatePIN = () => Math.floor(100000 + Math.random() * 900000).toString();

export const resendVerificationPIN = handleAsyncError(async (req, res, next) => {
    const { email } = req.body;

    if (!email) return next(new HandleError("Email is required", 400));

    const user = await User.findOne({ email });
    if (!user) return next(new HandleError("User not found", 404));
    if (user.isVerified) return next(new HandleError("Email already verified", 400));

    // Generate new PIN and hash it
    const pin = generatePIN();
    user.verificationPIN = crypto.createHash("sha256").update(pin).digest("hex");
    user.pinExpires = Date.now() + 15 * 60 * 1000; // 15 min expiry
    await user.save({ validateBeforeSave: false });

    const message = `Your email verification PIN is: ${pin}. It will expire in 15 minutes.`;

    try {
        await sendEmail({ email: user.email, subject: "Email Verification PIN", message });
        res.status(200).json({ success: true, message: `Verification PIN resent to ${user.email}` });
    } catch (error) {
        user.verificationPIN = undefined;
        user.pinExpires = undefined;
        await user.save({ validateBeforeSave: false });
        return next(new HandleError("Email could not be sent", 500));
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
    res.cookie("token", null, {
        expires: new Date(Date.now()),
        httpOnly: true,
    });
    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
});


// ✅ Forgot Password Controller
export const forgotPassword = handleAsyncError(async (req, res, next) => {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return next(new HandleError("User Not Found with this email", 404));
    }

    let resetToken;
    try {
        // Generate token
        resetToken = user.generateResetPasswordToken();

        // Save hashed token & expiry
        await user.save({ validateBeforeSave: false });
    } catch (error) {
        console.log(error);
        return next(new HandleError(error.message, 500));
    }

    const resetURL = `${req.protocol}://${req.get("host")}/password/reset/${resetToken}`;

    const message = `
Hello ${user.name || "User"},

We received a request to reset your password for your Bridge Gap Hospitals account.

To reset your password, please click the secure link below or copy and paste it into your browser:

🔗 ${resetURL}

This link is valid for the next 15 minutes only.  
If you do not reset your password within that time, you’ll need to request a new link.

If you did **not** make this request, you can safely ignore this email — your account will remain secure and your current password will continue to work.

Thank you,  
Ribbon & Laces Support Team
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


// ✅ Reset Password 
export const resetPassword = handleAsyncError(async (req, res, next) => {
    const { token } = req.params;

    if (!req.body || !req.body.password || !req.body.confirmPassword) {
        return next(new HandleError("Password and confirmPassword are required", 400));
    }

    const { password, confirmPassword } = req.body;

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
