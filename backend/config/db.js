import { Sequelize } from "sequelize";


const db = new Sequelize('Educations', 'root', 'Sandeep1234', {
    host: 'localhost',
    dialect: 'mysql',
});

 db.authenticate()
  .then(() => console.log("✅ MySQL Connected"))
  .catch((err) => console.error("❌ DB Connection Error:", err));

export default db;
