import mysql from "mysql2/promise";
import { dbConfig } from "../dbConfig.js";
// Protected admin routes
// app.get("/api/admin/products", authenticateToken, async (req, res) => {
export const getProducts = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }

  try {
    const connection = await mysql.createConnection(dbConfig);
    const [products] = await connection.execute("SELECT * FROM products");
    connection.end();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// Add authentication to contacts route
// app.get("/api/admin/contacts", authenticateToken, async (req, res) => {
export const getContacts = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }

  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute(
      "SELECT * FROM contacts ORDER BY id DESC"
    );
    await connection.end();
    res.status(200).json(rows);
  } catch (error) {
    console.error("Contacts fetch error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// app.post("/api/admin/products", authenticateToken, async (req, res) => {
export const UploadProducts = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }

  try {
    const { name, description, image_url, category, price, featured } =
      req.body;
    const connection = await mysql.createConnection(dbConfig);

    await connection.execute(
      "INSERT INTO products (name, description, image_url, category, price, featured) VALUES (?, ?, ?, ?, ?, ?)",
      [name, description, image_url, category, price, featured || false]
    );

    connection.end();
    res.status(201).json({ message: "Product added successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// app.put("/api/admin/products/:id", authenticateToken, async (req, res) => {
export const UpdateProduct = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }

  try {
    const { id } = req.params;
    const { name, description, image_url, category, price, featured } =
      req.body;
    const connection = await mysql.createConnection(dbConfig);

    await connection.execute(
      "UPDATE products SET name = ?, description = ?, image_url = ?, category = ?, price = ?, featured = ? WHERE id = ?",
      [name, description, image_url, category, price, featured, id]
    );

    connection.end();
    res.json({ message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// app.delete("/api/admin/products/:id", authenticateToken, async (req, res) => {
export const DeleteProduct = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }

  try {
    const { id } = req.params;
    const connection = await mysql.createConnection(dbConfig);

    await connection.execute("DELETE FROM products WHERE id = ?", [id]);
    connection.end();
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
