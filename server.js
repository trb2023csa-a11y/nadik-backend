require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const athleteRoutes = require("./routes/athlete");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/nadik");

app.use("/auth", authRoutes);
app.use("/athletes", athleteRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running...");
});
