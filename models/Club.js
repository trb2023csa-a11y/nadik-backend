const mongoose = require("mongoose");

const ClubSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  whatsapp_main: String,
  whatsapp_secondary: [String],
  plan: { type: String, default: "free" },
  subscription: {
    start_date: Date,
    expiry_date: Date,
    status: { type: String, default: "active" }
  },
  payment_status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Club", ClubSchema);
