// server/dgconfig.js
import dotenv from "dotenv";
dotenv.config();

export const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "admin",
  database: process.env.DB_NAME || "stonarts_db",
};

export const JWT_SECRET = process.env.JWT_SECRET || "stonarts_secret_key";
