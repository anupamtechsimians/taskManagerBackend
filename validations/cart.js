
const Joi = require('joi');

const cartSchema = Joi.object({
    varient_id: Joi.number().integer().required(),
    quantity: Joi.number().integer().min(1).required(),
  });

  module.exports = {cartSchema}
  