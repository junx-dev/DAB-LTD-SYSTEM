import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

let pool;

export const connectDatabase = async () => {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "BMS",
      port: parseInt(process.env.DB_PORT) || 3306,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // Test the connection
    const connection = await pool.getConnection();
    connection.release();
    return true;
  } catch (error) {
    console.error("Database connection error:", error.message);
    return false;
  }
};

// Global query helper function used by your controllers
export const query = async (sql, params) => {
  if (!pool) throw new Error("Database pool not initialized.");
  const [results] = await pool.execute(sql, params);
  return results;
};