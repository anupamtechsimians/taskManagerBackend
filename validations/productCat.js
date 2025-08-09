const Joi = require('joi');

const categorySchema = Joi.object({
  name: Joi.string().required(),
});
const categoryUpdateSchema= Joi.object({
  name: Joi.string(),

});


module.exports = {categorySchema,categoryUpdateSchema};
