const Joi = require('joi');

const orderItemSchema = Joi.object({
  productVariantId: Joi.number().integer().required(),
  quantity: Joi.number().integer().min(1).required(),
  price: Joi.number().precision(2).min(0).required(),
});

const shippingAddressSchema = Joi.object({
  fullName: Joi.string().min(1).max(100).required(),
  phone: Joi.string().min(7).max(20).required(),
  addressLine1: Joi.string().min(1).max(255).required(),
  addressLine2: Joi.string().max(255).allow('', null),
  city: Joi.string().min(1).max(100).required(),
  state: Joi.string().min(1).max(100).required(),
  postalCode: Joi.string().min(1).max(20).required(),
  country: Joi.string().min(1).max(100).required(),
});

const orderCreateSchema = Joi.object({
  userId: Joi.number().integer().required(),
  items: Joi.array().items(orderItemSchema).min(1).required(),
  shippingAddress: shippingAddressSchema.required(),
  paymentMethod: Joi.string().valid('credit_card', 'paypal', 'cash_on_delivery', 'stripe').required(),
  totalAmount: Joi.number().precision(2).min(0).required(),
  status: Joi.string().valid('pending', 'processing', 'shipped', 'delivered', 'cancelled').default('pending'),
  notes: Joi.string().max(500).optional().allow('', null),
});

module.exports = { orderCreateSchema };
