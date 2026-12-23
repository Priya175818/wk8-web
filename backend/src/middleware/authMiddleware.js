import jwt from "jsonwebtoken";

// Read and verify the JWT stored in the HttpOnly cookie.
const protect = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Please log in first." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    return res.status(401).json({ message: "Your session is invalid or expired." });
  }
};

export default protect;