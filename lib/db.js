import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'Root@1234',
  database: process.env.DB_NAME || 'pashumitra'
});

export default pool;
