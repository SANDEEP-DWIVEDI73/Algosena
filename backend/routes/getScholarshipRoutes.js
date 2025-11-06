import express from "express";
import { createGetScholarship, getAllGetScholarship } from "../controllers/getScholarshipController.js";

const router = express.Router();

router.post("/", createGetScholarship);
router.get("/", getAllGetScholarship);

export default router;
