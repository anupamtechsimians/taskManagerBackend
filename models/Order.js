const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Order = sequelize.define(
  "orders",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    totalAmount: DataTypes.DECIMAL(10, 2),
    user_id: DataTypes.INTEGER,
    status: {
      type: DataTypes.STRING,
      defaultValue: "pending",
    },
    paymentMethod: DataTypes.STRING,
    shippingAddress: DataTypes.TEXT,
  },
  {
    tableName: "orders",
    timestamps: true,
  }
);

module.exports = Order;
