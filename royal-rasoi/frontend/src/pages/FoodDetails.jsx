import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaClock, FaFire, FaMinus, FaPlus } from "react-icons/fa";
import { fetchFoodById, fetchReviews, fetchAllFoods, submitReviewApi } from "../services/catalog";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import Rating from "../components/Rating";
import ReviewCard from "../components/ReviewCard";
import FoodGrid from "../components/FoodGrid";
import LoadingSpinner from "../components/LoadingSpinner";
import { FALLBACK_IMAGE } from "../data/categories";
import { USE_API } from "../config";

export default function FoodDetails() {
  const { id } = useParams();
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [food, setFood] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [imgSrc, setImgSrc] = useState("");
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setFood(null);
    setNotFound(false);
    setQty(1);

    Promise.all([fetchFoodById(id), fetchAllFoods(), fetchReviews(id)])
      .then(([foodData, allFoods, reviewData]) => {
        if (!active) return;
        if (!foodData) { setNotFound(true); return; }
        setFood(foodData);
        setImgSrc(foodData.image);
        setReviews(reviewData);
        setRelated(allFoods.filter((f) => f.category === foodData.category && f.id !== foodData.id).slice(0, 4));
      })
      .catch(() => { if (active) setNotFound(true); });

    return () => { active = false; };
  }, [id]);

  if (notFound) return <Navigate to="/menu" replace />;
  if (!food) return <LoadingSpinner className="py-32" />;

  const wishlisted = isWishlisted(food.id);

  const handleAdd = () => {
    addItem(food, qty);
    showToast(`${qty} × ${food.name} added to cart`);
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) { showToast("Please login to submit a review", "error"); return; }
    if (!reviewText.trim()) return;
    setSubmitting(true);
    try {
      if (USE_API) {
        const created = await submitReviewApi(food.id, reviewRating, reviewText);
        setReviews((r) => [{ id: created._id, name: user.name, rating: reviewRating, comment: reviewText, date: "Just now" }, ...r]);
      } else {
        setReviews((r) => [{ id: Date.now(), name: user.name, rating: reviewRating, comment: reviewText, date: "Just now" }, ...r]);
      }
      setReviewText("");
      showToast("Review submitted, thank you!");
    } catch (err) {
      showToast(err.message || "Could not submit review", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-px py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 shadow-card">
          <img src={imgSrc} onError={() => setImgSrc(FALLBACK_IMAGE)} alt={food.name} className="h-full w-full object-cover" />
          <button
            onClick={() => { toggleWishlist(food); showToast(wishlisted ? "Removed from wishlist" : "Added to wishlist"); }}
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-ink/60 backdrop-blur flex items-center justify-center text-cream hover:bg-maroon"
          >
            {wishlisted ? <FaHeart className="text-maroonLight" /> : <FaRegHeart />}
          </button>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`h-4 w-4 rounded-sm border-2 flex items-center justify-center ${food.vegetarian ? "border-leaf" : "border-maroonLight"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${food.vegetarian ? "bg-leaf" : "bg-maroonLight"}`} />
            </span>
            {food.bestseller && <span className="bg-marigold text-ink text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full">Bestseller</span>}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-cream">{food.name}</h1>
          <div className="mt-2"><Rating value={food.rating} count={food.reviewCount} size="text-sm" /></div>

          <p className="mt-4 text-creamMuted leading-relaxed">{food.description}</p>

          <div className="mt-4 flex flex-wrap gap-4 text-sm text-creamMuted">
            <span className="flex items-center gap-1.5"><FaClock className="text-marigold" /> {food.prepTime || food.preparationTime}</span>
            <span className="flex items-center gap-1.5"><FaFire className="text-marigold" /> {food.calories} kcal</span>
            <span>Spice: {food.spiceLevel}</span>
          </div>

          {food.ingredients?.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-semibold text-cream mb-1.5">Ingredients</p>
              <div className="flex flex-wrap gap-2">
                {food.ingredients.map((ing) => <span key={ing} className="rounded-full bg-surface2 px-3 py-1 text-xs text-creamMuted">{ing}</span>)}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-marigold">₹{food.discountPrice ?? food.price}</span>
            {food.discountPrice && <span className="text-creamMuted line-through">₹{food.price}</span>}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-full bg-surface2 px-3 py-2">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-7 w-7 flex items-center justify-center text-cream"><FaMinus size={11} /></button>
              <span className="w-5 text-center font-semibold text-cream">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="h-7 w-7 flex items-center justify-center text-cream"><FaPlus size={11} /></button>
            </div>
            <button onClick={handleAdd} className="btn-primary">Add to Cart</button>
            <Link to="/checkout" onClick={handleAdd} className="btn-maroon">Buy Now</Link>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold text-cream mb-4">Customer Reviews</h2>
          <div className="card-surface p-5">
            {reviews.length === 0 && <p className="text-creamMuted text-sm">No reviews yet — be the first!</p>}
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-cream mb-4">Write a Review</h3>
          <form onSubmit={submitReview} className="card-surface p-5 space-y-3">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} onClick={() => setReviewRating(n)} className={`text-lg ${n <= reviewRating ? "text-marigold" : "text-creamMuted"}`}>★</button>
              ))}
            </div>
            <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} rows={3} placeholder="Share your experience..." className="w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream placeholder:text-creamMuted focus:outline-none" />
            <button disabled={submitting} className="btn-primary w-full !py-2 text-sm disabled:opacity-60" type="submit">{submitting ? "Submitting…" : "Submit Review"}</button>
            {!user && <p className="text-xs text-creamMuted">You'll need to <Link to="/login" className="text-marigold underline">login</Link> to submit.</p>}
          </form>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-cream mb-5">You May Also Like</h2>
          <FoodGrid foods={related} loading={false} />
        </div>
      )}
    </div>
  );
}
