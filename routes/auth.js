const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Club = require("../models/Club");

const router = express.Router();

router.post("/register", async (req, res) => {
  const exists = await Club.findOne({ email: req.body.email });
  if (exists) return res.send("Email exists");

  const hash = await bcrypt.hash(req.body.password, 10);

  const club = new Club({ ...req.body, password: hash });
  await club.save();

  res.send("Registered");
});

router.post("/login", async (req, res) => {
  const club = await Club.findOne({ email: req.body.email });
  if (!club) return res.send("Not found");

  const valid = await bcrypt.compare(req.body.password, club.password);
  if (!valid) return res.send("Wrong password");

  const token = jwt.sign(
    { id: club._id, email: club.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.send({ token });
});

module.exports = router;
