import { FaCopy, FaTag } from "react-icons/fa";
import { useToast } from "../context/ToastContext";

export default function CouponCard({ coupon }) {
  const { showToast } = useToast();
  const copy = () => {
    navigator.clipboard?.writeText(coupon.code);
    showToast(`Coupon ${coupon.code} copied`);
  };
  return (
    <div className="card-surface flex items-center justify-between gap-4 p-5 border-l-4 border-marigold">
      <div>
        <div className="flex items-center gap-2 text-marigold font-display text-lg font-bold"><FaTag /> {coupon.code}</div>
        <p className="text-sm text-cream mt-1">{coupon.description}</p>
        <p className="text-xs text-creamMuted mt-1">Min order ₹{coupon.minOrder} &middot; Valid till {coupon.expiry}</p>
      </div>
      <button onClick={copy} className="btn-outline !px-3 !py-2 text-xs flex-shrink-0"><FaCopy /> Copy</button>
    </div>
  );
}
