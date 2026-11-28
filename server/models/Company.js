import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Company = sequelize.define(
  "Company",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    email: DataTypes.STRING,
    visitDate: DataTypes.DATE,
    role: DataTypes.STRING,
    status: {
      type: DataTypes.ENUM("pending", "confirmed", "rejected"),
      allowNull: false,
      defaultValue: "pending"
    },
    rounds: { type: DataTypes.JSON, allowNull: false, defaultValue: [] }
  },
  { tableName: "companies", timestamps: true }
);

export default Company;
