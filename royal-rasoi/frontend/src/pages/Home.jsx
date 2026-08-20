import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import FoodGrid from "../components/FoodGrid";
import { categories } from "../data/categories";
import { fetchAllFoods } from "../services/catalog";
import { combos } from "../data/combos";

export default function Home() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchAllFoods().then((data) => {
      if (!active) return;
      setFoods(data);
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const bestsellers = foods.filter((f) => f.bestseller).slice(0, 8);
  const categoryCounts = Object.fromEntries(categories.map((c) => [c.id, foods.filter((f) => f.category === c.id).length]));

  return (
    <div>
      <Hero />

      <section className="container-px py-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="eyebrow">Browse</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-cream mt-1">Shop by Category</h2>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {categories.map((c) => <CategoryCard key={c.id} category={c} count={categoryCounts[c.id]} />)}
        </div>
      </section>

      <section className="container-px py-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="eyebrow">Loved by everyone</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-cream mt-1">Popular Right Now</h2>
          </div>
          <Link to="/menu" className="text-sm font-semibold text-marigold hover:underline hidden sm:block">View full menu &rarr;</Link>
        </div>
        <FoodGrid foods={bestsellers} loading={loading} />
      </section>

      <section className="container-px py-14">
        <p className="eyebrow">Great value</p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-cream mt-1 mb-6">Combo Deals</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {combos.map((c) => (
            <div key={c.id} className="card-surface overflow-hidden">
              <img src={c.image} alt={c.name} className="h-40 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display font-semibold text-cream text-lg">{c.name}</h3>
                <ul className="text-sm text-creamMuted mt-2 space-y-0.5">
                  {c.items.map((it, i) => <li key={i}>&bull; {it}</li>)}
                </ul>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-marigold">₹{c.price}</span>
                  <Link to="/menu" className="btn-primary !px-4 !py-2 text-sm">Order</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-px pb-16">
        <div className="card-surface grid gap-8 p-8 sm:grid-cols-4 text-center">
          <Stat label="Happy Customers" value="10K+" />
          <Stat label="Food Items" value="60+" />
          <Stat label="Average Rating" value="4.8★" />
          <Stat label="Years Experience" value="5+" />
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-display text-3xl font-bold text-marigold">{value}</p>
      <p className="text-sm text-creamMuted mt-1">{label}</p>
    </div>
  );
}
