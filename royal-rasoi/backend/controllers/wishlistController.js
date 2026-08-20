import { asyncHandler } from "../middleware/asyncHandler.js";
import User from "../models/User.js";
import Food from "../models/Food.js";

// @desc    Get the logged-in user's wishlist
// @route   GET /api/wishlist
// @access  Private
export const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate("wishlist");
  res.json({ success: true, data: user.wishlist });
});

// @desc    Add a food item to the wishlist
// @route   POST /api/wishlist/:foodId
// @access  Private
export const addToWishlist = asyncHandler(async (req, res) => {
  const food = await Food.findById(req.params.foodId);
  if (!food) {
    res.status(404);
    throw new Error("Food item not found");
  }
  const user = await User.findById(req.user._id);
  if (!user.wishlist.includes(food._id)) {
    user.wishlist.push(food._id);
    await user.save();
  }
  res.status(201).json({ success: true, data: user.wishlist });
});

// @desc    Remove a food item from the wishlist
// @route   DELETE /api/wishlist/:foodId
// @access  Private
export const removeFromWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.wishlist = user.wishlist.filter((id) => String(id) !== req.params.foodId);
  await user.save();
  res.json({ success: true, data: user.wishlist });
});
