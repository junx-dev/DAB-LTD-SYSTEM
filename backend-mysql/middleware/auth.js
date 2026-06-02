import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const auth = (req, res, next) => {
  const authHeader = req.header("Authorization");
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access denied. No authentication token provided." });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET || "junior");
    req.user = verified; 
    next();
  } catch (error) {
    res.status(403).json({ message: "Invalid or expired token security signature." });
  }
};

export default auth;