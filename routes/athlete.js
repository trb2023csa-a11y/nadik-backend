const express = require("express");
const Athlete = require("../models/Athlete");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const athlete = new Athlete({
    ...req.body,
    sports: req.body.sports.split(","),
    club_id: req.club.id
  });

  await athlete.save();
  res.send("Athlete added");
});

router.get("/", auth, async (req, res) => {
  const athletes = await Athlete.find({ club_id: req.club.id });
  res.send(athletes);
});

module.exports = router;
