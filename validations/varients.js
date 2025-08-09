const Joi = require('joi');

const variantCreateSchema = Joi.object({
    product_id: Joi.number().integer().required(),
    size: Joi.string().required(),
    color: Joi.string().required(),
    sku: Joi.string().required(),
    additionalPrice: Joi.number().min(0).optional().default(0),
    stock: Joi.number().integer().min(0).required(),
  });
  

  const variantUpdateSchema = Joi.object({
    size: Joi.string().optional(),
    color: Joi.string().optional(),
    sku: Joi.string().optional(),
    additionalPrice: Joi.number().min(0).optional(),
    stock: Joi.number().integer().min(0).optional(),
  });
  
module.exports = {variantCreateSchema, variantUpdateSchema}  