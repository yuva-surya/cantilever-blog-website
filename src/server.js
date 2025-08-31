const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
const url = "mongodb://49.37.131.34"; // Local MongoDB
const client = new MongoClient(url);
const dbName = "blog_website";

// API route
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection("logins");

    await collection.insertOne({ email, password });

    res.json({ message: "User saved successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
