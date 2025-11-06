import express from "express";
import { createContact} from "../controllers/contactUsController.js";

const router = express.Router();

router.post("/", createContact);

export default router;
