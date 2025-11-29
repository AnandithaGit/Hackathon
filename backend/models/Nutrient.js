import mongoose from "mongoose";

const NutrientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: "General" },
  unit: { type: String, default: "mg" },
  defaultDailyMin: { type: Number, default: 0 },
  defaultDailyMax: { type: Number, default: 100 },
  description: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});

const Nutrient = mongoose.model("Nutrient", NutrientSchema);
export default Nutrient;
