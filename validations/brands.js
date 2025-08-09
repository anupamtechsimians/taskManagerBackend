const Joi = require('joi');

const brandsSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().optional(),
});
const brandsUpdateSchema= Joi.object({
  name: Joi.string(),
  description: Joi.string().optional(),
});


module.exports = {brandsSchema,brandsUpdateSchema};
