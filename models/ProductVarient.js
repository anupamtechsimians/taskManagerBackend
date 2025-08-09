const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ProductVariant = sequelize.define(
  "product_varients",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    product_id: DataTypes.INTEGER,
    image: DataTypes.JSONB,
    size: DataTypes.STRING,  
    color: DataTypes.STRING, 
    sku: {
      type: DataTypes.STRING,
      unique: true,
    },
    additionalPrice: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    stock: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    }
  },
  {
    tableName: "product_varients",
    timestamps: true,
  }
);
// ProductVariant.sync({alter:true})

module.exports = ProductVariant;
