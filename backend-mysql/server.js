import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDatabase } from "./config/db.js";
import auth from "./middleware/auth.js";

// Import za routers nshya za BMS (Business Management System)
import authRoutes from "./routes/authRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import saleRoutes from "./routes/saleRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5555;

// Global Middleware
app.use(cors());
app.use(express.json());

// System Health Check Endpoint
app.get("/api/health", (_req, res) => {
  res.json({ message: "BMS API for DAB Enterprise Ltd is running smoothly" });
});

// Route Registrations nshya zihuye neza n'ibyo ikizamini gisaba
app.use("/api/auth", authRoutes);
app.use("/api/customers", auth, customerRoutes); // Zose zirinzwe na middleware y'umutekano (auth)
app.use("/api/products", auth, productRoutes);
app.use("/api/sales", auth, saleRoutes);
app.use("/api/reports", auth, reportRoutes);

// Global Error Handling Middleware
app.use((err, _req, res, _next) => {
  res.status(500).json({ message: err.message || "Internal Server Error" });
});

// Database Initialization & Server Boot Sequence
connectDatabase().then((ok) => {
  app.listen(PORT, () => {
    console.log(`🚀 BMS Server operating smoothly on port ${PORT}`);
    if (!ok) {
      console.log("⚠️ Database Connection Failed");
    } else {
      console.log("✨ Database Connected Successfully! Junior made it work for DAB Enterprise");
    }
  });
});