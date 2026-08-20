import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaClock, FaMinus, FaPlus } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { FALLBACK_IMAGE } from "../data/categories";
import Rating from "./Rating";

export default function FoodCard({ food }) {
  const { items, addItem, increaseQty, decreaseQty } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [imgSrc, setImgSrc] = useState(food.image);

  const cartItem = items.find((i) => i.id === food.id);
  const wishlisted = isWishlisted(food.id);

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(food);
    showToast(`${food.name} added to cart`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(food);
    showToast(wishlisted ? "Removed from wishlist" : "Added to wishlist", wishlisted ? "info" : "success");
  };

  return (
    <Link
      to={`/food/${food.id}`}
      className="group card-surface overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={imgSrc}
          onError={() => setImgSrc(FALLBACK_IMAGE)}
          alt={food.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 left-2 flex gap-1.5">
          <span className={`h-4 w-4 rounded-sm border-2 flex items-center justify-center ${food.vegetarian ? "border-leaf" : "border-maroonLight"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${food.vegetarian ? "bg-leaf" : "bg-maroonLight"}`} />
          </span>
          {food.bestseller && (
            <span className="bg-marigold text-ink text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full">
              Bestseller
            </span>
          )}
        </div>
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-2 right-2 h-8 w-8 rounded-full bg-ink/60 backdrop-blur flex items-center justify-center text-cream hover:bg-maroon transition-colors"
        >
          {wishlisted ? <FaHeart className="text-maroonLight" /> : <FaRegHeart />}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display font-semibold text-cream leading-snug line-clamp-1">{food.name}</h3>
        </div>
        <Rating value={food.rating} count={food.reviewCount} />
        <div className="flex items-center gap-1 text-xs text-creamMuted">
          <FaClock className="opacity-70" /> {food.prepTime}
        </div>
        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold text-marigold">₹{food.discountPrice ?? food.price}</span>
            {food.discountPrice && <span className="text-xs text-creamMuted line-through">₹{food.price}</span>}
          </div>

          {!cartItem ? (
            <button onClick={handleAdd} className="rounded-full bg-marigold px-3 py-1.5 text-xs font-bold text-ink hover:bg-marigoldDark transition-colors">
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-full bg-maroon px-2 py-1 text-cream" onClick={(e) => e.preventDefault()}>
              <button onClick={() => decreaseQty(food.id)} className="h-5 w-5 flex items-center justify-center"><FaMinus size={9} /></button>
              <span className="text-xs font-bold w-4 text-center">{cartItem.qty}</span>
              <button onClick={() => increaseQty(food.id)} className="h-5 w-5 flex items-center justify-center"><FaPlus size={9} /></button>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
