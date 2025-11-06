import sequelize from "../config/db.js";
import "../models/User.js";
import "../models/GetScholarship.js";
import "../models/ContactUs.js";
import "../models/ApplyScholarship.js";

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully!");
    await sequelize.sync({ alter: true });
    console.log("✅ Tables synced!");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};
