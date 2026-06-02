import { query } from "../config/db.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "DAB_ENTERPRISE_SECRET_KEY_2025";

// 1. LOGIN CONTROLLER (Koresha Username)
export const login = async (req, res) => {
  const { username, password } = req.body; // Gufata username toka muri frontend

  // Iri kosa ni ryo ryazaga niba habayeho ukwiyubaka kutajyanye
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  try {
    // Guhamagara muri DB ukoresheje izina rya Username
    const users = await query("SELECT * FROM users WHERE Username = ?", [username]);

    if (users.length === 0) {
      return res.status(401).json({ message: "Invalid username or password." });
    }

    const user = users[0];

    // Kugenzura password
    if (user.Password !== password) {
      return res.status(401).json({ message: "Invalid username or password." });
    }

    // Gukora token y'umutekano
    const token = jwt.sign(
      { id: user.UserID, username: user.Username },
      JWT_SECRET,
      { expiresIn: "7h" }
    );

    res.status(200).json({
      message: "Authentication successful.",
      token,
      user: { id: user.UserID, username: user.Username }
    });

  } catch (error) {
    res.status(500).json({ message: "Auth Engine runtime failure.", error: error.message });
  }
};

// 2. REGISTER CONTROLLER (Koresha Username)
export const register = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  try {
    const existing = await query("SELECT * FROM users WHERE Username = ?", [username]);
    if (existing.length > 0) {
      return res.status(400).json({ message: "Username handle is already registered." });
    }

    await query("INSERT INTO users (Username, Password) VALUES (?, ?)", [username, password]);
    res.status(201).json({ message: "System Operator account initialized successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Account generation aborted.", error: error.message });
  }
};
