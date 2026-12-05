import pool from "../config/database";
import { RowDataPacket } from "mysql2";

export interface Product extends RowDataPacket {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: string | null;
  image: string | null;
  badge: string | null;
  created_at: Date;
}

class ProductModel {
  // Get all products
  static async getAllProducts(): Promise<Product[]> {
    const [rows] = await pool.query<Product[]>(`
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
  static async getProductById(
    id: number
  ): Promise<Product | null> {
    const [rows] = await pool.query<Product[]>(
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

