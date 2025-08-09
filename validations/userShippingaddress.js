const Joi = require('joi');

const userShippingAddressSchema = Joi.object({
  userId: Joi.number().integer().required(),
  fullName: Joi.string().min(1).max(100).required(),
  phone: Joi.string().min(7).max(20).required(),
  addressLine1: Joi.string().min(1).max(255).required(),
  addressLine2: Joi.string().max(255).allow('', null),
  city: Joi.string().min(1).max(100).required(),
  state: Joi.string().min(1).max(100).required(),
  postalCode: Joi.string().min(1).max(20).required(),
  country: Joi.string().min(1).max(100).required(),
  isDefault: Joi.boolean().optional(),
});
module.exports = {userShippingAddressSchema}