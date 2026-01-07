const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();


//! creating db connection

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

//! connect to db

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1); // stop app if DB fails
  } else {
    console.log('db connected');
  }
})

module.exports = db;



