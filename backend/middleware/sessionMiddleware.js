// sessionSetup.js
const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);
const db = require("../config/db"); // your existing db connection

const dotenv = require("dotenv");
dotenv.config();


// MySQL session store with connection options
const sessionStore = new MySQLStore({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

const sessionMiddleware = session({
  key: "user_auth",
  secret: process.env.SESSION_SECRET,
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  },
});

module.exports = sessionMiddleware;
