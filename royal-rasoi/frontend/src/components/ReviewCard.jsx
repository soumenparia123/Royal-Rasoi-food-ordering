import Rating from "./Rating";

export default function ReviewCard({ review }) {
  return (
    <div className="border-b border-cream/10 py-4 last:border-0">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-cream">{review.name}</p>
        <span className="text-xs text-creamMuted">{review.date}</span>
      </div>
      <Rating value={review.rating} size="text-sm" />
      <p className="mt-1.5 text-sm text-creamMuted">{review.comment}</p>
    </div>
  );
}
