import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Feedback = sequelize.define(
  "Feedback",
  {
    studentEmail: { type: DataTypes.STRING, allowNull: false },
    companyName: { type: DataTypes.STRING, allowNull: false },
    roundNo: { type: DataTypes.INTEGER, allowNull: false },
    numberOfQuestions: DataTypes.INTEGER,
    subjects: DataTypes.TEXT,
    topics: DataTypes.TEXT,
    questions: DataTypes.TEXT,
    constraints: DataTypes.TEXT,
    advice: DataTypes.TEXT,
    status: {
      type: DataTypes.ENUM("pending", "reviewed", "rejected"),
      allowNull: false,
      defaultValue: "pending"
    }
  },
  { tableName: "feedback", timestamps: true }
);

export default Feedback;
