import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const GetScholarship = sequelize.define("GetScholarship", {
  student_name: { type: DataTypes.STRING, allowNull: false },
  mobile: { type: DataTypes.STRING, allowNull: false },
  emailid: { type: DataTypes.STRING, allowNull: false },
  course_name: { type: DataTypes.STRING, allowNull: false },
  country_name: { type: DataTypes.STRING, allowNull: false },
  university_name: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
  test_score: { type: DataTypes.FLOAT, allowNull: true },
});

export default GetScholarship;
