import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container-px py-24 text-center">
      <p className="font-display text-7xl font-bold text-marigold">404</p>
      <h1 className="font-display text-2xl font-semibold text-cream mt-3">Page Not Found</h1>
      <p className="text-creamMuted mt-2">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Back to Home</Link>
    </div>
  );
}
