const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

/* =========================
   MIDDLEWARE
========================= */


/* =========================
   ROOT TEST ROUTE
========================= */
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

/* =========================
   CONTACT FORM API
========================= */
app.post("/contact", (req, res) => {
  const { name, email, phone, message } = req.body;

  console.log("📩 Incoming data:", req.body);

  // Validation
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and Email are required"
    });
  }

  const sql =
    "INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, phone, message], (err) => {
    if (err) {
      console.error("❌ Database Error:", err);
      return res.status(500).json({
        success: false,
        message: "Failed to save message"
      });
    }

    res.status(200).json({
      success: true,
      message: "Message saved successfully"
    });
  });
});

/* =========================
   SERVER START
========================= */
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
