const sequelize = require("../../config/database");
const { QueryTypes } = require("sequelize");

const getAllProducts = async (req, res, next) => {
  try {
    const { start = 0, limit = 10, is_deleted, search } = req.query;

    const offset = parseInt(start, 10);
    const limitVal = parseInt(limit, 10);

    const limitQuery = `LIMIT ${limitVal} OFFSET ${offset}`;
    const searchQuery = search
      ? `AND p.name ILIKE '%${search.replace(/'/g, "''")}%'`
      : ``;
    const deleteQuery =
      typeof is_deleted !== "undefined"
        ? `AND p.is_deleted = ${is_deleted}`
        : `AND p.is_deleted = false`;
    const query = `
     SELECT 
    p.*, 
    (SELECT COUNT(*) 
     FROM product_varients pv 
     WHERE pv.product_id = p.id) AS varients
    FROM products p
      ${limitQuery};
    `;

    const countQuery = `
      SELECT COUNT(*) AS count
      FROM products p
    `;

    const rows = await sequelize.query(query, { type: QueryTypes.SELECT });
    const count = await sequelize.query(countQuery, {
      type: QueryTypes.SELECT,
    });

    res.json({
      count: +count[0]?.count || 0,
      rows,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = getAllProducts;
