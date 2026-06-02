import { Router } from "express";
import { createCustomer, getAllCustomers } from "../controllers/customerController.js";

const router = Router();

// Base route: /api/customers
router.get("/", getAllCustomers);    // Retrieve operation
router.post("/", createCustomer);    // Insert operation

export default router;