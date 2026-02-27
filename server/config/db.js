const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const promisePool = pool.promise();

const connectDB = async () => {
  try {
    const connection = await promisePool.getConnection();
    console.log('MySQL Database connected successfully');
    connection.release();
  } catch (error) {
    console.error('MySQL Database connection failed:', error.message);
    // process.exit(1); // Don't exit yet, maybe DB needs creation
  }
};

module.exports = { pool: promisePool, connectDB };
