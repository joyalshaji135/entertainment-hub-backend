import mongoose from "mongoose";

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = process.env.DB_NAME;

const connectDB = async () => {
  try {
    await mongoose.connect(`${MONGO_URL}${DB_NAME}`);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
