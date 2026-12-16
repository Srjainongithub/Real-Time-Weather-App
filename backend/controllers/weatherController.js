const Favorite = require("../models/Favorite");

exports.addFavorite = async (req, res) => {
  const { city, temperature, weather } = req.body;
  try {
    const newFav = new Favorite({ city, temperature, weather });
    await newFav.save();
    res.status(201).json(newFav);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find();
    res.status(200).json(favorites);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
