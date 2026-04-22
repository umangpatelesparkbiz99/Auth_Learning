import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

async function initDb() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.host || "localhost",
      user: process.env.user || "root",
      password: process.env.password || "root@123",
    });

    const dbName = process.env.database || "captchaDb";

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
    console.log(`Database '${dbName}' ensured.`);

    await connection.query(`USE \`${dbName}\``);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        passwd VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        last_login DATETIME NULL
      )
    `);
    console.log("Table 'users' ensured.");

    await connection.end();
    console.log("Database initialization complete.");
  } catch (error) {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  }
}

initDb();
