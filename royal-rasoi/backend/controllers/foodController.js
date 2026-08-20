import { asyncHandler } from "../middleware/asyncHandler.js";
import Food from "../models/Food.js";

// @desc    Get all foods (supports search, category, veg, price range, rating, sort, pagination)
// @route   GET /api/foods
// @access  Public
export const getFoods = asyncHandler(async (req, res) => {
  const { search, category, veg, bestseller, spicy, minPrice, maxPrice, minRating, sort, page = 1, limit = 20 } = req.query;

  const query = {};
  if (search) query.$text = { $search: search };
  if (category) query.category = category;
  if (veg === "true") query.vegetarian = true;
  if (veg === "false") query.vegetarian = false;
  if (bestseller === "true") query.bestseller = true;
  if (spicy === "true") query.spiceLevel = "Hot";
  if (minRating) query.rating = { $gte: Number(minRating) };
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  const sortMap = {
    price_low: { price: 1 },
    price_high: { price: -1 },
    rating: { rating: -1 },
    newest: { createdAt: -1 },
    popularity: { reviewCount: -1 },
  };
  const sortBy = sortMap[sort] || sortMap.popularity;

  const skip = (Number(page) - 1) * Number(limit);
  const [foods, total] = await Promise.all([
    Food.find(query).sort(sortBy).skip(skip).limit(Number(limit)),
    Food.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: foods,
    pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) },
  });
});

// @desc    Get single food by id
// @route   GET /api/foods/:id
// @access  Public
export const getFoodById = asyncHandler(async (req, res) => {
  const food = await Food.findById(req.params.id);
  if (!food) {
    res.status(404);
    throw new Error("Food item not found");
  }
  res.json({ success: true, data: food });
});

// @desc    Create a food item
// @route   POST /api/foods
// @access  Private/Admin
export const createFood = asyncHandler(async (req, res) => {
  const food = await Food.create(req.body);
  res.status(201).json({ success: true, data: food });
});

// @desc    Update a food item
// @route   PUT /api/foods/:id
// @access  Private/Admin
export const updateFood = asyncHandler(async (req, res) => {
  const food = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!food) {
    res.status(404);
    throw new Error("Food item not found");
  }
  res.json({ success: true, data: food });
});

// @desc    Delete a food item
// @route   DELETE /api/foods/:id
// @access  Private/Admin
export const deleteFood = asyncHandler(async (req, res) => {
  const food = await Food.findByIdAndDelete(req.params.id);
  if (!food) {
    res.status(404);
    throw new Error("Food item not found");
  }
  res.json({ success: true, message: "Food item deleted" });
});
