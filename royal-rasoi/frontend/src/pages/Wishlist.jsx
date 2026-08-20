import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import FoodGrid from "../components/FoodGrid";

export default function Wishlist() {
  const { wishlist } = useWishlist();
  return (
    <div className="container-px py-10">
      <h1 className="font-display text-3xl font-semibold text-cream mb-8">Your Wishlist</h1>
      {wishlist.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-creamMuted mb-4">You haven't saved anything yet.</p>
          <Link to="/menu" className="btn-primary">Browse Menu</Link>
        </div>
      ) : (
        <FoodGrid foods={wishlist} loading={false} />
      )}
    </div>
  );
}
