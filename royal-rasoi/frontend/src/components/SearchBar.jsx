import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function SearchBar({ large = false, initialValue = "" }) {
  const [q, setQ] = useState(initialValue);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/menu?search=${encodeURIComponent(q)}`);
  };

  return (
    <form onSubmit={handleSubmit} className={`flex items-center gap-2 rounded-full bg-surface/90 border border-cream/10 px-4 shadow-card ${large ? "py-3" : "py-2"}`}>
      <FaSearch className="text-marigold flex-shrink-0" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        type="text"
        placeholder="Search for biryani, pizza, burger..."
        className="w-full bg-transparent text-cream placeholder:text-creamMuted focus:outline-none"
      />
      <button type="submit" className="btn-primary !px-4 !py-1.5 text-sm flex-shrink-0">Search</button>
    </form>
  );
}
