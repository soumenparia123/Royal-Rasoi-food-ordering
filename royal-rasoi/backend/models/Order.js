import mongoose from "mongoose";

export const ORDER_STAGES = [
  "Order Placed",
  "Restaurant Accepted",
  "Food Preparing",
  "Food Ready",
  "Out for Delivery",
  "Delivered",
];

const orderItemSchema = new mongoose.Schema(
  {
    food: { type: mongoose.Schema.Types.ObjectId, ref: "Food", required: true },
    name: { type: String, required: true },
    image: String,
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const addressSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    mobile: { type: String, required: true },
    house: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pin: { type: String, required: true },
    landmark: String,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderCode: { type: String, unique: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: { type: [orderItemSchema], validate: (v) => v.length > 0 },
    address: { type: addressSchema, required: true },
    deliveryOption: { type: String, enum: ["Standard Delivery", "Express Delivery", "Pickup"], default: "Standard Delivery" },
    paymentMethod: { type: String, enum: ["COD", "UPI", "Credit Card", "Debit Card", "Net Banking"], required: true },
    couponCode: String,
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    status: { type: String, enum: [...ORDER_STAGES, "Cancelled"], default: "Order Placed" },
    estimatedMinutes: { type: Number, default: 40 },
  },
  { timestamps: true }
);

orderSchema.pre("validate", function generateOrderCode(next) {
  if (!this.orderCode) {
    this.orderCode = "RR" + Math.floor(100000 + Math.random() * 900000);
  }
  next();
});

export default mongoose.model("Order", orderSchema);
