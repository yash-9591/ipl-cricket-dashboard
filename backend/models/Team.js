const mongoose = require("mongoose");

const TeamSchema = new mongoose.Schema({
  name: String,
  trophies: Number,
});

module.exports = mongoose.model("Team", TeamSchema);