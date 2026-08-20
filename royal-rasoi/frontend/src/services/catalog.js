// Unified catalog/review data source: talks to the real API when
// VITE_USE_API=true, otherwise falls back to the bundled mock data.
import { USE_API } from "../config";
import { apiGetFoods, apiGetFoodById, apiGetReviews, apiCreateReview } from "./api";
import { foods as mockFoods, getFoodById as mockGetFoodById } from "../data/foods";
import { getReviewsForFood as mockGetReviews } from "../data/reviews";

const normalize = (f) => ({ ...f, id: f._id || f.id, prepTime: f.prepTime || f.preparationTime });

export async function fetchAllFoods() {
  if (!USE_API) return mockFoods;
  const res = await apiGetFoods({ limit: 200 });
  return res.data.map(normalize);
}

export async function fetchFoodById(id) {
  if (!USE_API) return mockGetFoodById(id);
  const res = await apiGetFoodById(id);
  return normalize(res.data);
}

export async function fetchReviews(foodId) {
  if (!USE_API) return mockGetReviews(foodId);
  const res = await apiGetReviews(foodId);
  return res.data.map((r) => ({
    id: r._id,
    name: r.user?.name || "Royal Rasoi Customer",
    rating: r.rating,
    comment: r.comment,
    date: new Date(r.createdAt).toLocaleDateString(),
  }));
}

// Returns the created review (API mode) or null (mock mode handles review
// state locally in the FoodDetails component).
export async function submitReviewApi(foodId, rating, comment) {
  if (!USE_API) return null;
  const res = await apiCreateReview({ food: foodId, rating, comment });
  return res.data;
}
