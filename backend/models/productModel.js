import pool from "../config/database.js";

class ProductModel {
  // Get all products
  static async getAllProducts() {
    const [rows] = await pool.query(`
      SELECT
        id,
        name,
        category,
        price,
        rating,
        reviews,
        image,
        badge,
        created_at
      FROM products
      ORDER BY id DESC
    `);

    return rows;
  }

  // Get product by ID
  static async getProductById(id) {
    const [rows] = await pool.query(
      `
      SELECT
        id,
        name,
        category,
        price,
        rating,
        reviews,
        image,
        badge,
        created_at
      FROM products
      WHERE id = ?
      `,
      [id]
    );

    return rows[0] || null;
  }
}

export default ProductModel;


