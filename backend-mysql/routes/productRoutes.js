import { Router } from "express";
import { createProduct, getAllProducts } from "../controllers/productController.js";

const router = Router();

// Base route: /api/products
router.get("/", getAllProducts);    // Retrieve operation
router.post("/", createProduct);    // Insert operation

export default router;