import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const ContactUs = sequelize.define("ContactUs", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  phone_number: { type: DataTypes.STRING, unique:true, allowNull: false },
});

export default ContactUs;
