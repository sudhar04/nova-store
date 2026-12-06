import pool from "../config/database.js";

class UserModel {
  // Find user using email
  static async findByEmail(email) {
    const [rows] = await pool.execute(
      `SELECT id, name, email, password, created_at
       FROM users
       WHERE email = ?
       LIMIT 1`,
      [email]
    );

    return rows.length > 0 ? rows[0] : null;
  }

  // Find user using ID
  static async findById(id) {
    const [rows] = await pool.execute(
      `SELECT id, name, email, password, created_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [id]
    );

    return rows.length > 0 ? rows[0] : null;
  }

  // Create a new user
  static async createUser(name, email, hashedPassword) {
    const [result] = await pool.execute(
      `INSERT INTO users (name, email, password)
       VALUES (?, ?, ?)`,
      [name, email, hashedPassword]
    );

    return result.insertId;
  }

  // Get public user details without password
  static async getPublicUserById(id) {
    const [rows] = await pool.execute(
      `SELECT id, name, email, created_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [id]
    );

    if (rows.length === 0) {
      return null;
    }

    return rows[0];
  }
}

export default UserModel;

