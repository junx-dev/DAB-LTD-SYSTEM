import { Router } from "express";
import { createSale, getAllSales, updateSale, deleteSale } from "../controllers/saleController.js";

const router = Router();

// Base route: /api/sales
router.get("/", getAllSales);         // Retrieve All Sales (Iyerekana kuri table)
router.post("/", createSale);         // Insert Sale & Deduct Stock Logic
router.put("/:id", updateSale);       // Update Operation (Guhindura PaymentStatus)
router.delete("/:id", deleteSale);    // Delete Operation (Gusiba no gusubiza ibicuruzwa mu stock)

export default router;