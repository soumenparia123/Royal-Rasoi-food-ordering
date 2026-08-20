export default function About() {
  return (
    <div className="container-px py-14 max-w-3xl mx-auto">
      <p className="eyebrow">Our Story</p>
      <h1 className="font-display text-4xl font-semibold text-cream mt-1 mb-6">About Royal Rasoi</h1>
      <img src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1200&q=80" alt="Restaurant kitchen" className="rounded-xl2 w-full h-64 object-cover mb-8 shadow-card" />
      <p className="text-creamMuted leading-relaxed mb-4">
        Royal Rasoi began in 2019 with a simple idea — bring the warmth of a home-cooked Indian meal to every doorstep.
        What started as a single kitchen has grown into a beloved name for authentic biryani, comforting curries,
        and the flavours of Bengal, all made with the same care as day one.
      </p>
      <p className="text-creamMuted leading-relaxed mb-8">
        Every dish is prepared fresh to order using quality ingredients sourced daily. Our kitchens follow strict
        hygiene standards, and our team of chefs blends traditional recipes with consistent, modern preparation
        so every plate tastes the way it should.
      </p>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 mb-10">
        <Stat value="10K+" label="Happy Customers" />
        <Stat value="60+" label="Food Items" />
        <Stat value="4.8★" label="Average Rating" />
        <Stat value="5+" label="Years Experience" />
      </div>

      <h2 className="font-display text-2xl font-semibold text-cream mb-3">Our Promise</h2>
      <ul className="text-creamMuted space-y-2 list-disc list-inside">
        <li>Fresh ingredients sourced every single day</li>
        <li>Hygienic, temperature-controlled kitchens</li>
        <li>Consistent recipes crafted by experienced chefs</li>
        <li>Fast, careful delivery so food arrives just right</li>
      </ul>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="card-surface p-4 text-center">
      <p className="font-display text-2xl font-bold text-marigold">{value}</p>
      <p className="text-xs text-creamMuted mt-1">{label}</p>
    </div>
  );
}
