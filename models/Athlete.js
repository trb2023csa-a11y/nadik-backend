const mongoose = require("mongoose");

const AthleteSchema = new mongoose.Schema({
  name: String,
  birthDate: Date,
  sports: [String],
  club_id: String,
  image: String,
  document: String
});

module.exports = mongoose.model("Athlete", AthleteSchema);
