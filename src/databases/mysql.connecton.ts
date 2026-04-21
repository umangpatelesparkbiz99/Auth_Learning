import mysql, { type Pool } from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool: Pool = mysql.createPool({
  host: process.env.host || "localhost",
  user: process.env.user || "root",
  password: process.env.password || "root@123",
  database: process.env.database || "captchaDb",
});

export { pool }