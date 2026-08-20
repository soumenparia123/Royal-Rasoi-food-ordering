import { asyncHandler } from "../middleware/asyncHandler.js";
import Order, { ORDER_STAGES } from "../models/Order.js";
import Food from "../models/Food.js";
import Coupon from "../models/Coupon.js";

const TAX_RATE = 0.05;
const DELIVERY_FEE = 40;
const FREE_DELIVERY_THRESHOLD = 499;

// @desc    Create a new order (validates cart, address & payment; computes totals server-side)
// @route   POST /api/orders
// @access  Private
export const createOrder = asyncHandler(async (req, res) => {
  const { items, address, deliveryOption, paymentMethod, couponCode } = req.body;

  if (!items || items.length === 0) {
    res.status(400);
    throw new Error("Cart is empty");
  }
  if (!address || !address.fullName || !address.mobile || !address.house || !address.street || !address.city || !address.state || !address.pin) {
    res.status(400);
    throw new Error("Complete delivery address is required");
  }
  if (!paymentMethod) {
    res.status(400);
    throw new Error("Payment method is required");
  }

  // Re-price every item from the database — never trust client-sent prices
  const foodIds = items.map((i) => i.food);
  const foods = await Food.find({ _id: { $in: foodIds } });
  const foodMap = new Map(foods.map((f) => [String(f._id), f]));

  const orderItems = items.map((i) => {
    const food = foodMap.get(String(i.food));
    if (!food) throw Object.assign(new Error(`Food item ${i.food} not found`), { statusCode: 400 });
    if (food.available === false) throw Object.assign(new Error(`${food.name} is currently unavailable`), { statusCode: 400 });
    return {
      food: food._id,
      name: food.name,
      image: food.image,
      price: food.discountPrice ?? food.price,
      qty: Math.max(1, Number(i.qty) || 1),
    };
  });

  const subtotal = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  let discount = 0;
  let appliedCouponCode;
  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), active: true });
    if (!coupon) {
      res.status(400);
      throw new Error("Invalid coupon code");
    }
    if (new Date(coupon.expiryDate) < new Date()) {
      res.status(400);
      throw new Error("This coupon has expired");
    }
    if (subtotal < coupon.minimumOrder) {
      res.status(400);
      throw new Error(`Minimum order of ₹${coupon.minimumOrder} required for this coupon`);
    }
    if (coupon.usedCount >= coupon.usageLimit) {
      res.status(400);
      throw new Error("This coupon has reached its usage limit");
    }
    discount = coupon.discountType === "flat" ? coupon.discount : Math.min((subtotal * coupon.discount) / 100, coupon.maxDiscount || Infinity);
    discount = Math.round(discount);
    appliedCouponCode = coupon.code;
    coupon.usedCount += 1;
    await coupon.save();
  }

  const deliveryFee = deliveryOption === "Pickup" ? 0 : subtotal - discount >= FREE_DELIVERY_THRESHOLD ? 0 : deliveryOption === "Express Delivery" ? DELIVERY_FEE + 40 : DELIVERY_FEE;
  const tax = Math.round((subtotal - discount) * TAX_RATE);
  const total = Math.max(0, subtotal - discount) + deliveryFee + tax;
  const estimatedMinutes = deliveryOption === "Express Delivery" ? 20 : deliveryOption === "Pickup" ? 15 : 40;

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    address,
    deliveryOption: deliveryOption || "Standard Delivery",
    paymentMethod,
    couponCode: appliedCouponCode,
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
    estimatedMinutes,
  });

  res.status(201).json({ success: true, data: order });
});

// @desc    Get logged-in user's orders (or all orders for admin)
// @route   GET /api/orders
// @access  Private
export const getOrders = asyncHandler(async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { user: req.user._id };
  const orders = await Order.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, data: orders });
});

// @desc    Get a single order by id or order code
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const order = await Order.findOne(id.match(/^[a-f\d]{24}$/i) ? { _id: id } : { orderCode: id });
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  if (req.user.role !== "admin" && String(order.user) !== String(req.user._id)) {
    res.status(403);
    throw new Error("Not authorized to view this order");
  }
  res.json({ success: true, data: order });
});

// @desc    Update order status (advance stage or cancel)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (![...ORDER_STAGES, "Cancelled"].includes(status)) {
    res.status(400);
    throw new Error("Invalid order status");
  }
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  res.json({ success: true, data: order });
});
