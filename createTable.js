import "dotenv/config";
import pool from "./src/config/db.js";

const createTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id TEXT PRIMARY KEY,
        name TEXT UNIQUE NOT NULL,

        gender TEXT,
        gender_probability FLOAT,
        sample_size INT,

        age INT,
        age_group TEXT,

        country_id TEXT,
        country_probability FLOAT,

        created_at TIMESTAMP
      );
    `);

    console.log("Table created successfully");
  } catch (err) {
    console.error("Error creating table:", err.message);
  } finally {
    process.exit();
  }
};

createTable();