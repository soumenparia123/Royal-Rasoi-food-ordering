import FoodCard from "./FoodCard";
import SkeletonCard from "./SkeletonCard";

export default function FoodGrid({ foods, loading, emptyMessage = "No dishes found." }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }
  if (!foods.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl2 border border-dashed border-creamMuted/40 py-16 text-center">
        <p className="font-display text-lg text-cream">{emptyMessage}</p>
        <p className="text-sm text-creamMuted">Try a different search or filter.</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {foods.map((food) => <FoodCard key={food.id} food={food} />)}
    </div>
  );
}
