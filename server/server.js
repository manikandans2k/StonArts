// server/server.js
import express from "express";
import cors from "cors";
import router from "./Routes/Router.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Database connection

// Routes
app.use("/api", router);
// Authentication routes

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
