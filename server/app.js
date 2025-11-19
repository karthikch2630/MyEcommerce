import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import errorHandleMiddleware from "./middleware/error.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/auth', userRoutes);
app.use('/api/v1', orderRoutes);

// Error handler
app.use(errorHandleMiddleware);

export default app;
