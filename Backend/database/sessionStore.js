
const mysql = require("mysql2/promise");
const MySQLStore = require("express-mysql-session")(
  require("express-session")
);

require("dotenv").config();

const sessionPool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,

  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
});

const sessionStore = new MySQLStore(
  {
    clearExpired: true,
    checkExpirationInterval: 15 * 60 * 1000,
    expiration: 8 * 60 * 60 * 1000,
    createDatabaseTable: true,
    schema: {
      tableName: "sessions",
    },
  },
  sessionPool
);

module.exports = sessionStore;
