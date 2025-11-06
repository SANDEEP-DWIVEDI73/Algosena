import express from "express";
import { createApply, getApplies } from "../controllers/applyScholarshipController.js";

const router = express.Router();

router.post("/", createApply);
router.get("/", getApplies);

export default router;
