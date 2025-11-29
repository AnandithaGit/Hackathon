import express from "express";
import Nutrient from "../models/Nutrient.js";

const router = express.Router();

// GET all nutrients
router.get("/", async (req, res) => {
  try {
    const nutrients = await Nutrient.find();
    res.json(nutrients);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch nutrients" });
  }
});

export default router;
