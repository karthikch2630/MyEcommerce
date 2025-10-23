import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/my-commerce-ribbon";

const connectDB = async () => {

  const conn = await mongoose.connect(MONGO_URI);
  console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

};

export default connectDB;
