import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const secure= process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true, // JavaScript in the browser cannot read this cookie.
  secure: secure,
  sameSite: secure? "none":"lax",
  maxAge: 24 * 60 * 60 * 1000
};

const createToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "1d" });

// Create a new user account.
export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword
    });

    res.cookie("token", createToken(user._id.toString()), cookieOptions);
    return res.status(201).json({
      message: "Account created successfully.",
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    next(error);
  }
};

// Verify credentials and start a session.
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Incorrect email or password." });
    }

    res.cookie("token", createToken(user._id.toString()), cookieOptions);
    return res.status(200).json({
      message: "Login successful.",
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    next(error);
  }
};

// Return the currently authenticated user.
export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select("_id name email");
    if (!user) return res.status(401).json({ message: "User account was not found." });

    return res.status(200).json({
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    next(error);
  }
};

// Remove the authentication cookie from the browser.
export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: secure,
    sameSite: secure? "none":"lax"
  });
  return res.status(200).json({ message: "Logged out successfully." });
};