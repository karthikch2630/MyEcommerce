import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import errorHandleMiddleware from "./middleware/error.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/auth', userRoutes);
app.use('/api/v1', orderRoutes);
// app.use('/api/v1/admin', adminRoutes);

// Error handler (should be last middleware)
app.use(errorHandleMiddleware);

export default app;
