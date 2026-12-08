import { ArrowRight, Heart, MapPin, Search, Star } from "lucide-react";
import { DESTINATIONS, REGIONS } from "../data/trips";
import { formatCurrency, matchesSearch } from "../utils/format";

function DestinationCard({ destination, isSaved, onToggleSave, onBook }) {
  return (
    <article className="destination-card">
      <div className="destination-image-wrap">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          className="destination-image"
        />
        <span className="destination-badge">{destination.badge}</span>
        <button
          type="button"
          className={`save-button ${isSaved ? "saved" : ""}`}
          aria-label={isSaved ? "Remove from saved trips" : "Save trip"}
          aria-pressed={isSaved}
          onClick={() => onToggleSave(destination.id)}
        >
          <Heart size={17} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="destination-info">
        <div className="destination-heading">
          <div>
            <h3>{destination.name}</h3>
            <p>
              <MapPin size={13} /> {destination.country}{" "}
              <span className="dot-separator">·</span> {destination.days} days
            </p>
          </div>
          <span
            className="rating"
            title={`${destination.rating} rating from ${destination.reviews} reviews`}
          >
            <Star size={14} fill="currentColor" /> {destination.rating}
            <span className="rating-count">({destination.reviews})</span>
          </span>
        </div>

        <p className="destination-description">{destination.description}</p>

        <div className="card-bottom">
          <div>
            <strong>{formatCurrency(destination.price)}</strong>
            <span> / person</span>
          </div>
          <button
            type="button"
            className="text-button"
            onClick={() => onBook(destination)}
          >
            Explore <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function DestinationGrid({
  searchQuery,
  activeRegion,
  onRegionChange,
  onClearSearch,
  onResetAll,
  savedIds,
  onToggleSave,
  onBook,
}) {
  const filterTabs = [
    ...REGIONS,
    ...(savedIds.length > 0 ? [`Saved (${savedIds.length})`] : []),
  ];

  const isSavedTab = activeRegion.startsWith("Saved");

  const filteredDestinations = DESTINATIONS.filter((destination) => {
    const matchesRegion = isSavedTab
      ? savedIds.includes(destination.id)
      : activeRegion === "All places" || destination.region === activeRegion;

    return matchesRegion && matchesSearch(destination, searchQuery);
  });

  const isFiltered = activeRegion !== "All places" || searchQuery.trim() !== "";

  return (
    <section className="section destinations-section" id="destinations">
      <div className="section-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark">✳</span> FIND YOUR PLACE
          </div>
          <h2>
            Somewhere worth
            <br className="desktop-break" /> getting lost.
          </h2>
        </div>
        <p className="section-intro">
          Small-group journeys, thoughtfully put together.
          <br />
          Big on feeling. Never just a checklist.
        </p>
      </div>

      <div className="destination-toolbar">
        <div
          className="filter-list"
          role="tablist"
          aria-label="Filter by region"
        >
          {filterTabs.map((tab) => {
            const selected =
              tab === activeRegion || (isSavedTab && tab.startsWith("Saved"));
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selected}
                className={selected ? "filter-chip active" : "filter-chip"}
                onClick={() =>
                  onRegionChange(tab.startsWith("Saved") ? "Saved" : tab)
                }
              >
                {tab}
              </button>
            );
          })}
        </div>

        <span className="results-count">
          {searchQuery.trim()
            ? `${filteredDestinations.length} ${
                filteredDestinations.length === 1 ? "result" : "results"
              } for “${searchQuery.trim()}”`
            : isSavedTab
            ? `${filteredDestinations.length} saved`
            : "Handpicked for you"}
        </span>
      </div>

      {filteredDestinations.length > 0 ? (
        <div className="destination-grid">
          {filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              isSaved={savedIds.includes(destination.id)}
              onToggleSave={onToggleSave}
              onBook={onBook}
            />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <Search size={23} />
          <h3>No places found just yet</h3>
          <p>Try a different search or browse all of our journeys.</p>
          <button
            type="button"
            className="text-button"
            onClick={onClearSearch}
          >
            See all places <ArrowRight size={15} />
          </button>
        </div>
      )}

      <button
        type="button"
        className="all-journeys"
        onClick={() => {
          onResetAll();
          document
            .getElementById("destinations")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        {isFiltered
          ? `View all ${DESTINATIONS.length} journeys`
          : `Showing all ${DESTINATIONS.length} journeys`}{" "}
        <ArrowRight size={16} />
      </button>
    </section>
  );
}
