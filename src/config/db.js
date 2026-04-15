import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,

  ssl: {
    rejectUnauthorized: false
  },

  // 👇 optional but good for stability under load
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

// 🔥 DB health check (helps debugging + shows it's connected)
pool.query("SELECT NOW()")
  .then((res) => {
    console.log("PostgreSQL connected:", res.rows[0].now);
  })
  .catch((err) => {
    console.error("PostgreSQL connection error:", err.message);
  });

export default pool;