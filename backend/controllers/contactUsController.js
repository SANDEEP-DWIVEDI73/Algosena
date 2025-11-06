import ContactUs from "../models/ContactUs.js";
import { Op } from "sequelize";  // ✅ Import this line

export const createContact = async (req, res) => {
  try {
    const { name, email, phone_number } = req.body;

    if (!name || !email || !phone_number) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Check if email or phone already exists
    const existing = await ContactUs.findOne({
      where: {
        [Op.or]: [{ email }, { phone_number }],
      },
    });

    if (existing) {
      return res.status(400).json({ message: "Email or phone already exists" });
    }

    await ContactUs.create({ name, email, phone_number });
    res.status(201).json({
    success: true,
    message: "Contact saved successfully!",
});
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({ message: "Server error" });
  }
};
