const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const wardrobeRoutes = require("./routes/wardrobeRoutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/wardrobe", wardrobeRoutes);

app.get("/", (req, res) => {
  res.send("Digital Wardrobe Assistant API running");
});

module.exports = app;
