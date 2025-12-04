import mysql from "mysql2/promise";
import { dbConfig } from "../dbConfig.js";

// Public routes
// app.get("/api/products", async (req, res) => {
export const Products = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [products] = await connection.execute("SELECT * FROM products");
    connection.end();
    res.json(products);
  } catch (error) {
        console.error("Error fetching products:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// app.get("/api/services", async (req, res) => {
export const Services = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [services] = await connection.execute("SELECT * FROM services");
    connection.end();
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// app.post("/api/contact", async (req, res) => {
export const Contact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    const connection = await mysql.createConnection(dbConfig);

    await connection.execute(
      "INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)",
      [name, email, phone, message]
    );

    connection.end();
    res.status(201).json({ message: "Message sent successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
