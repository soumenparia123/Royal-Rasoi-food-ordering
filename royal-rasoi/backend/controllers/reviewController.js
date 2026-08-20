import { asyncHandler } from "../middleware/asyncHandler.js";
import Review from "../models/Review.js";
import Food from "../models/Food.js";

async function recalculateFoodRating(foodId) {
  const stats = await Review.aggregate([
    { $match: { food: foodId } },
    { $group: { _id: "$food", avgRating: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);
  const { avgRating = 0, count = 0 } = stats[0] || {};
  await Food.findByIdAndUpdate(foodId, { rating: Math.round(avgRating * 10) / 10, reviewCount: count });
}

// @desc    Submit a review for a food item
// @route   POST /api/reviews
// @access  Private
export const createReview = asyncHandler(async (req, res) => {
  const { food, rating, comment } = req.body;
  if (!food || !rating || !comment) {
    res.status(400);
    throw new Error("food, rating and comment are required");
  }

  const foodDoc = await Food.findById(food);
  if (!foodDoc) {
    res.status(404);
    throw new Error("Food item not found");
  }

  const existing = await Review.findOne({ user: req.user._id, food });
  if (existing) {
    res.status(400);
    throw new Error("You have already reviewed this item");
  }

  const review = await Review.create({ user: req.user._id, food, rating, comment });
  await recalculateFoodRating(food);

  const populated = await review.populate("user", "name");
  res.status(201).json({ success: true, data: populated });
});

// @desc    Get all reviews for a food item
// @route   GET /api/reviews/:foodId
// @access  Public
export const getReviewsForFood = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ food: req.params.foodId }).populate("user", "name").sort({ createdAt: -1 });
  res.json({ success: true, data: reviews });
});

// @desc    Delete own review
// @route   DELETE /api/reviews/:id
// @access  Private
export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    res.status(404);
    throw new Error("Review not found");
  }
  if (String(review.user) !== String(req.user._id) && req.user.role !== "admin") {
    res.status(403);
    throw new Error("Not authorized to delete this review");
  }
  const foodId = review.food;
  await review.deleteOne();
  await recalculateFoodRating(foodId);
  res.json({ success: true, message: "Review deleted" });
});
