import express from "express";
import { createLead, getLeads, getLeadById, updateLead, deleteLead, exportLeads } from "../controllers/lead.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/export", authenticateToken, exportLeads);
router.post("/", createLead);
router.get("/", authenticateToken, getLeads);
router.get("/:id", authenticateToken, getLeadById);
router.put("/:id", authenticateToken, updateLead);
router.delete("/:id", authenticateToken, deleteLead);

export default router;
