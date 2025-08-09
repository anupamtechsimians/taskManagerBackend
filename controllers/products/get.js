const sequelize = require("../../config/database");
const { QueryTypes } = require("sequelize");

const getUser = async (req, res, next) => {
  const { id } = req.params;
  try {
    const query = `select p.*,pv.* from products p
                    left join product_varients pv on pv.product_id = p.id
                    where p.id =:id
                    `;

    const data = await sequelize.query(query, {
      replacements: { id: id },
      type: QueryTypes.SELECT,
    });

    const program = {
      ...data[0],
      varients: data.map((row) => ({
        size: row.size,
        color: row.color,
        sku: row.sku,
        additionalPrice: row.additionalPrice,
        images: row.images,
      })),
    };

    res.json(program);
  } catch (err) {
    next(err);
  }
};

module.exports = getUser;
