import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./database/index.js";
import { errorHandler } from "./middleware/errorHandler.js";

import userRoutes from "./routes/userRoutes.js";
import getScholarshipRoutes from "./routes/getScholarshipRoutes.js";
import contactUsRoutes from "./routes/contactUsRoutes.js";
import applyScholarshipRoutes from "./routes/applyScholarshipRoutes.js";

const port = 8000;
const app = express();

// ✅ Proper CORS Configuration
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true, // Optional: use only if sending cookies/auth headers
}));

app.use(express.json());

connectDB();

app.use("/api/users", userRoutes);
app.use("/api/get-scholarship", getScholarshipRoutes);
app.use("/api/contact-us", contactUsRoutes);
app.use("/api/apply-scholarship", applyScholarshipRoutes);

app.use(errorHandler);

app.listen(port, () => {
  console.log('✅ Server is running on port', port);
});
