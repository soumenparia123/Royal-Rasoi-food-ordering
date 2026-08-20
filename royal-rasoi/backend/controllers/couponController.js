import { asyncHandler } from "../middleware/asyncHandler.js";
import Coupon from "../models/Coupon.js";

// @desc    Get all active coupons
// @route   GET /api/coupons
// @access  Public
export const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find({ active: true, expiryDate: { $gte: new Date() } }).sort({ createdAt: -1 });
  res.json({ success: true, data: coupons });
});

// @desc    Create a coupon
// @route   POST /api/coupons
// @access  Private/Admin
export const createCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.create({ ...req.body, code: req.body.code?.toUpperCase() });
  res.status(201).json({ success: true, data: coupon });
});

// @desc    Update a coupon
// @route   PUT /api/coupons/:id
// @access  Private/Admin
export const updateCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!coupon) {
    res.status(404);
    throw new Error("Coupon not found");
  }
  res.json({ success: true, data: coupon });
});

// @desc    Delete a coupon
// @route   DELETE /api/coupons/:id
// @access  Private/Admin
export const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findByIdAndDelete(req.params.id);
  if (!coupon) {
    res.status(404);
    throw new Error("Coupon not found");
  }
  res.json({ success: true, message: "Coupon deleted" });
});

// @desc    Validate & preview a coupon against a subtotal (does not redeem it)
// @route   POST /api/coupons/apply
// @access  Public
export const applyCoupon = asyncHandler(async (req, res) => {
  const { code, subtotal } = req.body;
  if (!code || subtotal == null) {
    res.status(400);
    throw new Error("code and subtotal are required");
  }
  const coupon = await Coupon.findOne({ code: code.toUpperCase(), active: true });
  if (!coupon) {
    return res.status(400).json({ success: false, message: "Invalid coupon code" });
  }
  if (new Date(coupon.expiryDate) < new Date()) {
    return res.status(400).json({ success: false, message: "This coupon has expired" });
  }
  if (subtotal < coupon.minimumOrder) {
    return res.status(400).json({ success: false, message: `Minimum order of ₹${coupon.minimumOrder} required` });
  }
  const amount = coupon.discountType === "flat" ? coupon.discount : Math.min((subtotal * coupon.discount) / 100, coupon.maxDiscount || Infinity);
  res.json({ success: true, data: { code: coupon.code, amount: Math.round(amount), description: coupon.description } });
});
