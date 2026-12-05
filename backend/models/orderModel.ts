import pool from "../config/database";
import {
  ResultSetHeader,
  RowDataPacket,
} from "mysql2";
import type { PoolConnection } from "mysql2/promise";

export interface OrderProduct {
  productId: number;
  quantity: number;
}

export interface OrderItem extends RowDataPacket {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  price: string;
  quantity: number;
}

export interface Order extends RowDataPacket {
  id: number;
  user_id: number;
  total_amount: string;
  status: string;
  shipping_address: string;
  created_at: Date;
}

class OrderModel {
  static async createOrder(
    userId: number,
    items: OrderProduct[],
    shippingAddress: string
  ): Promise<number> {
    const connection: PoolConnection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      let totalAmount = 0;

      const productDetails: {
        id: number;
        name: string;
        price: number;
        quantity: number;
      }[] = [];

      for (const item of items) {
        const [rows] = await connection.execute<RowDataPacket[]>(
          `SELECT id, name, price
           FROM products
           WHERE id = ?
           FOR UPDATE`,
          [item.productId]
        );

        if (rows.length === 0) {
          throw new Error(`Product ${item.productId} not found`);
        }

        const product = rows[0];
        const price = Number(product.price);

        totalAmount += price * item.quantity;

        productDetails.push({
          id: Number(product.id),
          name: String(product.name),
          price,
          quantity: item.quantity,
        });
      }

      const [orderResult] =
        await connection.execute<ResultSetHeader>(
          `INSERT INTO orders
           (user_id, total_amount, shipping_address)
           VALUES (?, ?, ?)`,
          [userId, totalAmount, shippingAddress]
        );

      const orderId = orderResult.insertId;

      for (const item of productDetails) {
        await connection.execute(
          `INSERT INTO order_items
           (order_id, product_id, product_name, price, quantity)
           VALUES (?, ?, ?, ?, ?)`,
          [
            orderId,
            item.id,
            item.name,
            item.price,
            item.quantity,
          ]
        );
      }

      await connection.commit();

      return orderId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async getOrdersByUser(
    userId: number
  ): Promise<Order[]> {
    const [rows] = await pool.execute<Order[]>(
      `SELECT id, user_id, total_amount, status,
              shipping_address, created_at
       FROM orders
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    return rows;
  }

  static async getOrderItems(
    orderId: number
  ): Promise<OrderItem[]> {
    const [rows] = await pool.execute<OrderItem[]>(
      `SELECT id, order_id, product_id,
              product_name, price, quantity
       FROM order_items
       WHERE order_id = ?`,
      [orderId]
    );

    return rows;
  }
}

export default OrderModel;
