import pool from "../config/database";
import { ResultSetHeader, RowDataPacket } from "mysql2";

// User information returned from the database
export interface User extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  password: string;
  created_at: Date;
}

// User information safe to return to the frontend
export interface PublicUser {
  id: number;
  name: string;
  email: string;
  created_at: Date;
}

class UserModel {
  // Find user using email
  static async findByEmail(email: string): Promise<User | null> {
    const [rows] = await pool.execute<User[]>(
      `SELECT id, name, email, password, created_at
       FROM users
       WHERE email = ?
       LIMIT 1`,
      [email]
    );

    return rows.length > 0 ? rows[0] : null;
  }

  // Find user using ID
  static async findById(id: number): Promise<User | null> {
    const [rows] = await pool.execute<User[]>(
      `SELECT id, name, email, password, created_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [id]
    );

    return rows.length > 0 ? rows[0] : null;
  }

  // Create a new user
  static async createUser(
    name: string,
    email: string,
    hashedPassword: string
  ): Promise<number> {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO users (name, email, password)
       VALUES (?, ?, ?)`,
      [name, email, hashedPassword]
    );

    return result.insertId;
  }

  // Get public user details without password
  static async getPublicUserById(
    id: number
  ): Promise<PublicUser | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `SELECT id, name, email, created_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [id]
    );

    if (rows.length === 0) {
      return null;
    }

    return rows[0] as PublicUser;
  }
}

export default UserModel;
