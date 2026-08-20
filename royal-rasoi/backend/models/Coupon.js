import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    description: { type: String, default: "" },
    discountType: { type: String, enum: ["flat", "percent"], default: "flat" },
    discount: { type: Number, required: true, min: 0 },
    maxDiscount: { type: Number },
    minimumOrder: { type: Number, default: 0 },
    category: { type: String },
    expiryDate: { type: Date, required: true },
    usageLimit: { type: Number, default: 1000 },
    usedCount: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Coupon", couponSchema);
