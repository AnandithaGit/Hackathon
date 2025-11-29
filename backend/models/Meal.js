import mongoose from "mongoose";

const MealSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true },
    nutrients: { type: Object, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model("Meal", MealSchema);
