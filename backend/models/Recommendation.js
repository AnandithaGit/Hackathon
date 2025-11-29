import mongoose from "mongoose";

const RecommendationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  detail: { type: String, default: "" },
  active: { type: Boolean, default: true },
  priority: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const Recommendation = mongoose.model("Recommendation", RecommendationSchema);
export default Recommendation;
