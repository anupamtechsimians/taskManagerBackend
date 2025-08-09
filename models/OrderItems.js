const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const OrderItem = sequelize.define(
  "order_items",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    quantity: DataTypes.INTEGER,
    priceAtPurchase: DataTypes.DECIMAL(10, 2),
  },
  {
    tableName: "order_items",
    timestamps: false,
  }
);

module.exports = OrderItem;
