import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => res.json({ message: "To-Do API is running." }));
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Return clear errors instead of crashing the server.
app.use((error, req, res, next) => {
  console.error(error.message);
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID or data format." });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: "This email is already registered." });
  }
  return res.status(500).json({ message: "Something went wrong. Please try again." });
});

export default app;