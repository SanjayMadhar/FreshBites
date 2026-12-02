const express = require("express");
const router = express.Router();
const { getFoods, getFoodById, seedFoods } = require("../controllers/foodController");

router.get("/", getFoods);
router.get("/:id", getFoodById);
router.post("/seed", seedFoods);

module.exports = router;
