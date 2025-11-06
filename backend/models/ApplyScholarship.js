import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const ApplyScholarship = sequelize.define("ApplyScholarship", {
  student_name: { type: DataTypes.STRING, allowNull: false },
  emailid: { type: DataTypes.STRING, allowNull: false },
  number: { type: DataTypes.STRING, allowNull: false },
  country_name: { type: DataTypes.STRING, allowNull: false },
  course_name: { type: DataTypes.STRING, allowNull: false },
});

export default ApplyScholarship;
