import express from "express";
import User from "../models/User.js";
import Meal from "../models/Meal.js";

const router = express.Router();

// GET all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

// GET all meals
router.get("/meals", async (req, res) => {
  try {
    const meals = await Meal.find({});
    res.json(meals);
  } catch (err) {
    res.status(500).json({ message: "Error fetching meals" });
  }
});

export default router;
