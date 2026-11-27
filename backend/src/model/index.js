import Category from "./category.js";
import Product from "./product.js";

Category.hasMany(Product, {
  as: "products",
  foreignKey: { name: "categoryId", allowNull: false },
  onDelete: "RESTRICT",
  onUpdate: "CASCADE",
});
Product.belongsTo(Category, {
  as: "category",
  foreignKey: { name: "categoryId", allowNull: false },
  onDelete: "RESTRICT",
  onUpdate: "CASCADE",
});

export { Category, Product };
