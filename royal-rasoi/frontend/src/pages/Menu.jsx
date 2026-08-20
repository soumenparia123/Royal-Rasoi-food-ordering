import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaFilter, FaTimes } from "react-icons/fa";
import SearchBar from "../components/SearchBar";
import FoodGrid from "../components/FoodGrid";
import { fetchAllFoods } from "../services/catalog";
import { categories } from "../data/categories";

const SORTS = [
  { id: "popularity", label: "Popularity" },
  { id: "price_low", label: "Price: Low to High" },
  { id: "price_high", label: "Price: High to Low" },
  { id: "rating", label: "Rating" },
  { id: "newest", label: "Newest" },
];

const PAGE_SIZE = 12;

export default function Menu() {
  const [params, setParams] = useSearchParams();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let active = true;
    fetchAllFoods().then((data) => { if (active) setFoods(data); });
    return () => { active = false; };
  }, []);

  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const veg = params.get("veg") || ""; // veg | nonveg | vegan
  const bestseller = params.get("bestseller") === "1";
  const spicy = params.get("spicy") === "1";
  const sort = params.get("sort") || "popularity";
  const minPrice = Number(params.get("min") || 0);
  const maxPrice = Number(params.get("max") || 1000);
  const minRating = Number(params.get("minRating") || 0);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [search, category, veg, bestseller, spicy, sort, minPrice, maxPrice, minRating]);

  useEffect(() => setVisibleCount(PAGE_SIZE), [search, category, veg, bestseller, spicy, sort, minPrice, maxPrice, minRating]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value === "" || value === false || value == null) next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  const filtered = useMemo(() => {
    let list = foods.filter((f) => {
      const price = f.discountPrice ?? f.price;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${f.name} ${f.category} ${(f.ingredients || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category && f.category !== category) return false;
      if (veg === "veg" && !f.vegetarian) return false;
      if (veg === "nonveg" && f.vegetarian) return false;
      if (bestseller && !f.bestseller) return false;
      if (spicy && f.spiceLevel !== "Hot") return false;
      if (price < minPrice || price > maxPrice) return false;
      if (f.rating < minRating) return false;
      return true;
    });

    switch (sort) {
      case "price_low": list = [...list].sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price)); break;
      case "price_high": list = [...list].sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price)); break;
      case "rating": list = [...list].sort((a, b) => b.rating - a.rating); break;
      case "newest": list = [...list].sort((a, b) => b.id - a.id); break;
      default: list = [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    }
    return list;
  }, [search, category, veg, bestseller, spicy, sort, minPrice, maxPrice, minRating]);

  const visible = filtered.slice(0, visibleCount);

  const clearFilters = () => setParams(search ? new URLSearchParams({ search }) : new URLSearchParams());

  return (
    <div className="container-px py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Full Menu</p>
          <h1 className="font-display text-3xl font-semibold text-cream mt-1">
            {category ? categories.find((c) => c.id === category)?.name : "All Dishes"}
          </h1>
        </div>
        <div className="w-full sm:max-w-sm"><SearchBar initialValue={search} /></div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button onClick={() => update("category", "")} className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${!category ? "bg-marigold text-ink border-marigold" : "border-cream/20 text-cream"}`}>All</button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => update("category", category === c.id ? "" : c.id)} className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${category === c.id ? "bg-marigold text-ink border-marigold" : "border-cream/20 text-cream"}`}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <aside className={`${showFilters ? "block" : "hidden"} lg:block`}>
          <div className="card-surface p-5 space-y-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between lg:hidden">
              <p className="font-display font-semibold text-cream">Filters</p>
              <button onClick={() => setShowFilters(false)}><FaTimes className="text-cream" /></button>
            </div>

            <div>
              <p className="text-sm font-semibold text-cream mb-2">Diet</p>
              <div className="flex flex-col gap-1.5 text-sm text-creamMuted">
                {[["", "All"], ["veg", "Vegetarian"], ["nonveg", "Non-Vegetarian"]].map(([val, label]) => (
                  <label key={val} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" checked={veg === val} onChange={() => update("veg", val)} className="accent-marigold" /> {label}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-cream mb-2">Price</p>
              <div className="flex items-center gap-2 text-xs text-creamMuted">
                <input type="number" value={minPrice} onChange={(e) => update("min", e.target.value)} className="w-full rounded-lg bg-surface2 px-2 py-1.5" placeholder="Min" />
                <span>–</span>
                <input type="number" value={maxPrice} onChange={(e) => update("max", e.target.value)} className="w-full rounded-lg bg-surface2 px-2 py-1.5" placeholder="Max" />
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-cream mb-2">Minimum Rating</p>
              <div className="flex gap-1.5">
                {[0, 3, 4, 4.5].map((r) => (
                  <button key={r} onClick={() => update("minRating", r)} className={`rounded-full px-2.5 py-1 text-xs border ${minRating === r ? "bg-marigold text-ink border-marigold" : "border-cream/20 text-creamMuted"}`}>{r === 0 ? "Any" : `${r}+`}</button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-creamMuted cursor-pointer">
              <input type="checkbox" checked={bestseller} onChange={(e) => update("bestseller", e.target.checked)} className="accent-marigold" /> Bestseller only
            </label>
            <label className="flex items-center gap-2 text-sm text-creamMuted cursor-pointer">
              <input type="checkbox" checked={spicy} onChange={(e) => update("spicy", e.target.checked)} className="accent-marigold" /> Spicy
            </label>

            <button onClick={clearFilters} className="btn-outline w-full !py-2 text-xs">Clear all filters</button>
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setShowFilters(true)} className="lg:hidden btn-outline !px-3 !py-1.5 text-xs"><FaFilter /> Filters</button>
            <p className="text-sm text-creamMuted hidden lg:block">{filtered.length} dishes found</p>
            <select value={sort} onChange={(e) => update("sort", e.target.value)} className="ml-auto rounded-full bg-surface2 text-cream text-xs px-3 py-2 focus:outline-none">
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>

          <FoodGrid foods={visible} loading={loading} emptyMessage={`No dishes match "${search}"`} />

          {!loading && visibleCount < filtered.length && (
            <div className="mt-8 flex justify-center">
              <button onClick={() => setVisibleCount((c) => c + PAGE_SIZE)} className="btn-outline">Load More</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
