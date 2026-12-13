const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'snehitha_1210',
  database: 'digital_canteen',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  authPlugins: {
    mysql_clear_password: undefined
  }
});

async function testConnection() {
  try {
    const connection = await db.getConnection();
    console.log('MySQL Database Connected Successfully!');
    connection.release();
  } catch (error) {
    console.error('MySQL Connection Failed:', error.message);
  }
}

testConnection();

module.exports = db;