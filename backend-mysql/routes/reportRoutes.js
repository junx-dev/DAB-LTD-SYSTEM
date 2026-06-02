import { Router } from "express";
import { getBMSReport } from "../controllers/reportController.js";

const router = Router();

// Base route: /api/reports
router.get("/", getBMSReport);

export default router;