require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

pool.connect((err) => {
  if (err) {
    console.error('Gagal terhubung ke PostgreSQL:', err.stack);
  } else {
    console.log('Berhasil terhubung ke database PostgreSQL (db_tbs)!');
  }
});

module.exports = pool;