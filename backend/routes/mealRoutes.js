import express from "express";
import Meal from "../models/Meal.js";

const router = express.Router();

// log a meal
router.post("/log", async (req, res) => {
  try {
    const { userId, name, nutrients } = req.body;

    if (!userId || !name) {
      return res.status(400).json({ error: "Missing userId or meal name" });
    }

    const meal = new Meal({
      userId,
      name,
      nutrients,
    });

    await meal.save();
    res.json({ success: true, meal });
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: "Failed to save meal" });
  }
});

export default router;
