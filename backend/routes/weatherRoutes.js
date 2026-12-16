const express = require("express");
const router = express.Router();
const { addFavorite, getFavorites } = require("../controllers/weatherController");

router.post("/favorite", addFavorite);
router.get("/favorite", getFavorites);

module.exports = router;
