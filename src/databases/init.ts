import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

async function initDB() {
  try {
    // Connect to MySQL without specifying a database initially
    const connection = await mysql.createConnection({
        host: process.env.host || "localhost",
        user: process.env.user || "root",
        password: process.env.password || "root@123",
    });

    console.log("Connected to MySQL server.");

    const dbName = process.env.database || "captchaDb";

    // Create Database if it doesn't exist
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    console.log(`Database '${dbName}' created or already exists.`);

    // Switch to our new database
    await connection.changeUser({ database: dbName });

    // Create the required users table schema
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        passwd VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        last_login DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `;
    
    await connection.query(createTableQuery);
    console.log("Table 'users' verified/created successfully.");

    await connection.end();
    console.log("Database setup is 100% complete!");
  } catch (error) {
    console.error("Database initialization failed. Please ensure MySQL is running locally and the credentials in .env are correct:");
    console.error(error);
    process.exit(1);
  }
}

initDB();
