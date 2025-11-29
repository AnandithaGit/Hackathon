import mongoose from "mongoose";
import dotenv from "dotenv";
import Nutrient from "./models/Nutrient.js";
import Recommendation from "./models/Recommendation.js";

dotenv.config();

const nutrients = [
  { name: "Protein", category: "Macronutrient", unit: "g", defaultDailyMin: 45, defaultDailyMax: 65, description: "Helps build muscle and repair tissue." },
  { name: "Calcium", category: "Mineral", unit: "mg", defaultDailyMin: 1000, defaultDailyMax: 1300, description: "Supports bone health." },
  { name: "Vitamin C", category: "Vitamin", unit: "mg", defaultDailyMin: 65, defaultDailyMax: 90, description: "Boosts immunity and tissue repair." }
];

const recs = [
  { title: "Increase Protein Intake", detail: "Try adding lean meats, eggs, or legumes to your meals.", priority: 2 },
  { title: "Boost Calcium Levels", detail: "Consider milk, yogurt, almonds, or leafy greens.", priority: 1 },
  { title: "Add Vitamin C Sources", detail: "Include citrus fruits, berries, or peppers.", priority: 3 }
];

async function seed() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected!");

    console.log("Clearing old data...");
    await Nutrient.deleteMany({});
    await Recommendation.deleteMany({});

    console.log("Inserting nutrients...");
    await Nutrient.insertMany(nutrients);

    console.log("Inserting recommendations...");
    await Recommendation.insertMany(recs);

    console.log("Seeding completed! 🎉");
    mongoose.connection.close();
  } catch (err) {
    console.error("Error during seeding:", err);
    mongoose.connection.close();
  }
}

seed();
