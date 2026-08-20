import CouponCard from "../components/CouponCard";
import { coupons } from "../data/coupons";

export default function Offers() {
  return (
    <div className="container-px py-10">
      <p className="eyebrow">Deals for you</p>
      <h1 className="font-display text-3xl font-semibold text-cream mt-1 mb-8">Offers &amp; Coupons</h1>
      <div className="grid gap-5 sm:grid-cols-2">
        {coupons.map((c) => <CouponCard key={c.code} coupon={c} />)}
      </div>
    </div>
  );
}
