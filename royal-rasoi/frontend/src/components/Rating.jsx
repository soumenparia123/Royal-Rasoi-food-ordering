import { FaStar, FaRegStar } from "react-icons/fa";

export default function Rating({ value = 0, count, size = "text-xs" }) {
  const full = Math.round(value);
  return (
    <span className={`inline-flex items-center gap-1 ${size}`}>
      <span className="inline-flex text-marigold">
        {Array.from({ length: 5 }).map((_, i) =>
          i < full ? <FaStar key={i} /> : <FaRegStar key={i} />
        )}
      </span>
      <span className="font-semibold">{value.toFixed(1)}</span>
      {count != null && <span className="text-creamMuted">({count})</span>}
    </span>
  );
}
