const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
  city: String,
  temperature: Number,
  weather: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Favorite", FavoriteSchema);
