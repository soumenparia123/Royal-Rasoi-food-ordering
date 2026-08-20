const names = ["Aarav Sharma", "Priya Das", "Rohan Mehta", "Ananya Roy", "Kabir Singh", "Ishita Sen", "Vikram Nair", "Sneha Gupta"];
const comments = [
  "Absolutely loved it, tasted just like home-cooked food!",
  "Great portion size and arrived hot. Will order again.",
  "Good flavour, could use a touch less oil for my taste.",
  "One of the best I've had from any delivery app.",
  "Packaging was neat and the food stayed warm.",
  "Spice level was perfect, exactly as described.",
  "Delivery was quick, food quality was consistent.",
  "A bit pricey but worth it for the taste.",
];

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function getReviewsForFood(foodId) {
  const rand = seededRandom(Number(foodId) * 17 + 3);
  const count = 3 + Math.floor(rand() * 3);
  return Array.from({ length: count }).map((_, i) => ({
    id: `${foodId}-${i}`,
    name: names[Math.floor(rand() * names.length)],
    rating: 3 + Math.round(rand() * 2),
    comment: comments[Math.floor(rand() * comments.length)],
    date: ["2 days ago", "1 week ago", "3 weeks ago", "1 month ago"][Math.floor(rand() * 4)],
  }));
}
