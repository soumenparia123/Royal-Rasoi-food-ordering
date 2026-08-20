import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1600&q=80"
          alt="Spread of Indian dishes"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/80 to-ink" />
      </div>

      <div className="relative container-px pt-16 pb-20 sm:pt-24 sm:pb-28">
        <p className="eyebrow animate-fadeUp">Royal Rasoi &middot; Since 2019</p>
        <h1 className="animate-fadeUp mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.1] text-cream sm:text-6xl" style={{ animationDelay: "80ms" }}>
          Delicious Food, <span className="text-marigold">Delivered</span> To Your Door
        </h1>
        <p className="animate-fadeUp mt-4 max-w-md text-creamMuted sm:text-lg" style={{ animationDelay: "160ms" }}>
          Fresh ingredients. Authentic flavours. Fast delivery.
        </p>

        <div className="animate-fadeUp mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
          <Link to="/menu" className="btn-primary">Order Now</Link>
          <Link to="/menu" className="btn-outline">Explore Menu</Link>
        </div>

        <div className="animate-fadeUp mt-10 max-w-xl" style={{ animationDelay: "320ms" }}>
          <SearchBar large />
        </div>
      </div>
    </section>
  );
}
