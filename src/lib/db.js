import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "a basit@123",
  database: "auth_project",
});

export default db;
