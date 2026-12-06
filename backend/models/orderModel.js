import pool from "../config/database.js";

class OrderModel {
  // Create a new order
  static async createOrder(userId, items, shippingAddress) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      let totalAmount = 0;

      const productDetails = [];

      for (const item of items) {
        const [rows] = await connection.execute(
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

      const [orderResult] = await connection.execute(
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

  // Get orders belonging to a user
  static async getOrdersByUser(userId) {
    const [rows] = await pool.execute(
      `SELECT id, user_id, total_amount, status,
              shipping_address, created_at
       FROM orders
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    return rows;
  }

  // Get items belonging to an order
  static async getOrderItems(orderId) {
    const [rows] = await pool.execute(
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

