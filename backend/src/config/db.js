import mongoose from "mongoose";

// Connect the application to MongoDB.
const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected successfully");
};

export default connectDB;