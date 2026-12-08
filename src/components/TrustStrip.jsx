import { Heart, ShieldCheck, Star, Users } from "lucide-react";
import { AVERAGE_RATING, TOTAL_REVIEWS } from "../data/trips";

export default function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="trust-item">
        <ShieldCheck size={19} />
        <span>Thoughtfully vetted stays</span>
      </div>
      <div className="trust-item">
        <Users size={19} />
        <span>Small groups, always</span>
      </div>
      <div className="trust-item">
        <Heart size={19} />
        <span>Local, in all the right ways</span>
      </div>
      <div className="trust-review">
        <Star size={15} fill="currentColor" />
        <strong>{AVERAGE_RATING}/5</strong>
        <span>from {TOTAL_REVIEWS.toLocaleString()} verified reviews</span>
      </div>
    </section>
  );
}
