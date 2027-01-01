require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

// Initialize app
const app = express();

// CORS (allow frontend on Vercel)
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"],
  })
);

// Body parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Ensure uploads folder exists
const uploadDir = "./uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Health check for Render
app.get("/healthz", (req, res) => {
  res.status(200).send("OK");
});

// ---------------------------
// MongoDB Connection
// ---------------------------

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });

// ---------------------------
// Import Routes
// ---------------------------
const formRoutes = require("./routes/formRoutes");

// Use the routes under /api
app.use("/api", formRoutes);

// ---------------------------
// Start Server
// ---------------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
