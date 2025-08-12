const Joi = require('joi');

const productCreateSchema = Joi.object({
  name: Joi.string().required(),
  image: Joi.string().optional(),
  description: Joi.string().optional(),
  price: Joi.number().precision(2).min(0).required(),
  discountPercent: Joi.number().integer().min(0).max(100).optional().default(0),
  stockQuantity: Joi.number().integer().min(0).optional().default(0),
  brand_id: Joi.number().integer().required(),
  category_id: Joi.number().integer().required(),
  variants: Joi.array().items(Joi.object({
    size: Joi.string().required(),
    color: Joi.string().required(),
    image: Joi.array().optional(),
    sku: Joi.string().required(),
    additionalPrice: Joi.number().min(0).optional().default(0),
    stock: Joi.number().integer().min(0).required(),
  })).min(1).required(),
});

const productUpdateSchema = Joi.object({
    name: Joi.string().optional(),
    image: Joi.string().optional(),
    description: Joi.string().optional(),
    price: Joi.number().precision(2).min(0).optional(),
    discountPercent: Joi.number().integer().min(0).max(100).optional(),
    stockQuantity: Joi.number().integer().min(0).optional(),
    isActive: Joi.boolean().optional(),
    image: Joi.array().optional(),
    brandId: Joi.number().integer().optional(),
    category_id: Joi.number().integer().optional(),
  });
module.exports = {productCreateSchema, productUpdateSchema}  