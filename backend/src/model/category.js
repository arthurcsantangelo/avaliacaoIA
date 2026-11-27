import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Category = sequelize.define(
  "Category",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(80),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
        len: [1, 80],
      },
    },
  },
  {
    tableName: "categories",
  },
);

export default Category;
