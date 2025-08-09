const Joi = require('joi');

const userWishlistSchema = Joi.object({
    product_id: Joi.number().integer().required(),
  });
  
  module.exports={userWishlistSchema}