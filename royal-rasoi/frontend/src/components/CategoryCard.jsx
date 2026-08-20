import { Link } from "react-router-dom";

export default function CategoryCard({ category, count }) {
  return (
    <Link
      to={`/menu?category=${category.id}`}
      className="group relative flex-shrink-0 w-32 sm:w-36 overflow-hidden rounded-xl2 shadow-card"
    >
      <img src={category.image} alt={category.name} loading="lazy" className="h-32 sm:h-36 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <p className="font-display font-semibold text-cream text-sm leading-tight">{category.name}</p>
        {count != null && <p className="text-[11px] text-creamMuted">{count} items</p>}
      </div>
    </Link>
  );
}
