const Products = require('../../models/products');
const { productUpdateSchema } = require('../../validations/products');

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { org_id } = req.user;

    const { error, value } = productUpdateSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    const product = await Products.findOne({
      where: { id },
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await product.update(value);
    return res.status(200).json(product);
  } catch (e) {
    next(e);
  }
};

module.exports = updateProduct;
