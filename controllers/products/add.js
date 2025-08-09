const Products = require('../../models/products');
const ProductVariant = require('../../models/ProductVarient');  // Note spelling: Varient or Variant?
const { productCreateSchema } = require('../../validations/products');

const addUser = async (req, res, next) => {
  try {
    // Validate input
    const { error, value } = productCreateSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    // Destructure validated data
    const {
      name,
      description,
      price,
      discountPercent,
      stockQuantity,
      brand_id,
      category_id,
      variants,
      isActive,
      image
    } = value;

    // Create product
    const product = await Products.create({
      name,
      description,
      price,
      discountPercent,
      stockQuantity,
      isActive,
      brand_id,
      image,
      category_id,
    });

    const variantsToCreate = variants.map((variant) => ({
      ...variant,
      product_id: product.id,
    }));

    const createdVariants = await ProductVariant.bulkCreate(variantsToCreate);

    const productWithVariants = product.toJSON();
    productWithVariants.variants = createdVariants;

    return res.status(201).json(productWithVariants);
  } catch (e) {
    next(e);
  }
};

module.exports = addUser;
