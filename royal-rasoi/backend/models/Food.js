import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Food name is required"], trim: true },
    category: { type: String, required: [true, "Category is required"], index: true },
    description: { type: String, default: "" },
    ingredients: [{ type: String }],
    price: { type: Number, required: [true, "Price is required"], min: 0 },
    discountPrice: { type: Number, min: 0 },
    image: { type: String, default: "" },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    vegetarian: { type: Boolean, default: false },
    spiceLevel: { type: String, enum: ["Mild", "Medium", "Hot"], default: "Medium" },
    preparationTime: { type: String, default: "30 min" },
    calories: { type: Number, default: 0 },
    available: { type: Boolean, default: true },
    bestseller: { type: Boolean, default: false },
  },
  { timestamps: true }
);

foodSchema.index({ name: "text", category: "text", ingredients: "text" });

export default mongoose.model("Food", foodSchema);
