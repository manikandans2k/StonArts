// server/Routes/Router.js
import express, { Router } from "express";
import jwt from "jsonwebtoken";
import mysql from "mysql2/promise";
import { Register, Login } from "../Controller/User.js";
import { dbConfig, JWT_SECRET } from "../dbConfig.js";

import { Products, Services, Contact } from "../Controller/Product.js";
import {
  getProducts,
  getContacts,
  UploadProducts,
  UpdateProduct,
  DeleteProduct,
} from "../Controller/AdminDashbord.js";

 const router = express.Router();

// Authentication middleware
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const connection = await mysql.createConnection(dbConfig);
    const [users] = await connection.execute(
      "SELECT id, username, email, role FROM users WHERE id = ?",
      [decoded.userId]
    );
    connection.end();

    if (users.length === 0) {
      return res.status(403).json({ error: "Invalid token" });
    }

    req.user = users[0];
    next();
  } catch (error) {
    return res.status(403).json({ error: "Invalid token" });
  }
};

// Routes
// Public routes
router.post("/register", Register);
router.post("/login", Login);
router.get("/products", Products);
router.get("/services", Services);
router.post("/contact", Contact);

// Admin routes (require authentication)
router.get("/admin/products", authenticateToken, getProducts);
router.get("/admin/contacts", authenticateToken, getContacts);
router.post("/admin/products", authenticateToken, UploadProducts);
router.put("/admin/products/:id", authenticateToken, UpdateProduct);
router.delete("/admin/products/:id", authenticateToken, DeleteProduct);

export default router; // ✅ add this
