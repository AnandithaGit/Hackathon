import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/adminRoutes.js";
import mealRoutes from "./routes/mealRoutes.js";
import nutrientRoutes from "./routes/nutrientRoutes.js"; // ⭐ NEW

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "*",
    methods: "GET,POST,PUT,DELETE,OPTIONS",
    allowedHeaders: "Content-Type,Authorization",
  })
);

app.use(express.json());

// Connect to MongoDB
console.log("Connecting to MongoDB...");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err));

// ROUTES
app.use("/", authRoutes);
app.use("/admin", adminRoutes);
app.use("/meals", mealRoutes);

// ⭐ NEW NUTRIENT + RECOMMENDATION ROUTES
app.use("/api/nutrients", nutrientRoutes);

const PORT = process.env.PORT || 8082;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
