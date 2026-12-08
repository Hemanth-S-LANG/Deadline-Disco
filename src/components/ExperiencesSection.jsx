import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PACKAGES } from "../data/trips";
import { formatCurrency } from "../utils/format";

export default function ExperiencesSection({ onBook }) {
  return (
    <section className="section experiences-section" id="experiences">
      <div className="experiences-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark">✳</span> A GOOD PLACE TO START
          </div>
          <h2>
            Journeys with
            <br />
            a point of view.
          </h2>
        </div>
        <p>
          All the good bits, already thought through.
          <br />
          Just bring your sense of wonder.
        </p>
      </div>

      <div className="package-grid">
        {PACKAGES.map((pkg, index) => (
          <article
            className={`package-card package-${index + 1}`}
            key={pkg.id}
          >
            <img src={pkg.image} alt={`${pkg.name} — ${pkg.country}`} />
            <div className="package-gradient" />
            <div className="package-topline">
              <span>{pkg.tag}</span>
              <span>
                <ArrowUpRight size={16} />
              </span>
            </div>

            <div className="package-copy">
              <span className="package-kicker">THE ROAMLY EDIT</span>
              <h3>{pkg.name}</h3>
              <p>{pkg.detail}</p>
              <div className="package-footer">
                <span>
                  From <strong>{formatCurrency(pkg.price)}</strong> / person
                </span>
                <button
                  type="button"
                  aria-label={`Book ${pkg.name}`}
                  onClick={() => onBook(pkg)}
                >
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
