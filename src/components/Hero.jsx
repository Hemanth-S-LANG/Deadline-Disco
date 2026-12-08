import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  CalendarDays,
  ChevronDown,
  MapPin,
  Search,
} from "lucide-react";
import { addDaysISO, formatDateRange, getTodayISO } from "../utils/format";

export default function Hero({
  searchQuery,
  onSearchChange,
  selectedDates,
  onDatesChange,
}) {
  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const [draftDeparture, setDraftDeparture] = useState(selectedDates.departure);
  const [draftReturn, setDraftReturn] = useState(selectedDates.returnDate);
  const [dateError, setDateError] = useState("");
  const datePickerRef = useRef(null);
  const todayISO = getTodayISO();

  useEffect(() => {
    setDraftDeparture(selectedDates.departure);
    setDraftReturn(selectedDates.returnDate);
  }, [selectedDates]);

  useEffect(() => {
    function handleOutside(event) {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target)
      ) {
        setDateMenuOpen(false);
        setDateError("");
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    document
      .getElementById("destinations")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function applyPreset(daysOut, tripLength) {
    const dep = addDaysISO(todayISO, daysOut);
    const ret = addDaysISO(dep, tripLength);
    onDatesChange({ departure: dep, returnDate: ret });
    setDateError("");
    setDateMenuOpen(false);
  }

  function applyCustomDates() {
    if (!draftDeparture && !draftReturn) {
      onDatesChange({ departure: "", returnDate: "" });
      setDateError("");
      setDateMenuOpen(false);
      return;
    }
    if (!draftDeparture || !draftReturn) {
      setDateError("Select both departure and return dates.");
      return;
    }
    if (draftDeparture < todayISO) {
      setDateError("Departure date cannot be in the past.");
      return;
    }
    if (draftReturn <= draftDeparture) {
      setDateError("Return date must be after departure.");
      return;
    }
    onDatesChange({ departure: draftDeparture, returnDate: draftReturn });
    setDateError("");
    setDateMenuOpen(false);
  }

  const whenLabel = formatDateRange(
    selectedDates.departure,
    selectedDates.returnDate
  );

  return (
    <section className="hero">
      <div className="hero-photo" />
      <div className="hero-shade" />

      <div className="hero-content">
        <div className="eyebrow hero-eyebrow">
          <span /> YOUR NEXT CHAPTER STARTS HERE
        </div>
        <h1>
          Find your
          <br />
          somewhere<span>.</span>
        </h1>
        <p>Thoughtful trips for the places that stay with you.</p>
        <a className="hero-discover" href="#destinations">
          Discover our journeys <ArrowDown size={16} />
        </a>
      </div>

      <form className="hero-search" onSubmit={handleSubmit}>
        <label className="search-destination">
          <span className="search-icon">
            <MapPin size={18} />
          </span>
          <span className="field-copy">
            <span className="field-label">Where to?</span>
            <input
              aria-label="Search destinations"
              placeholder="Try “Kyoto” or “the coast”"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </span>
        </label>

        <div className="search-divider" />

        <div className="search-date-wrap" ref={datePickerRef}>
          <button
            type="button"
            className="search-date search-date-button"
            aria-expanded={dateMenuOpen}
            aria-haspopup="dialog"
            onClick={() => setDateMenuOpen((prev) => !prev)}
          >
            <CalendarDays size={18} />
            <span>
              <span className="field-label">When</span>
              <span className="field-value">{whenLabel}</span>
            </span>
            <ChevronDown
              size={15}
              className={`muted-icon ${dateMenuOpen ? "rotated" : ""}`}
            />
          </button>

          {dateMenuOpen && (
            <div
              className="date-popover"
              role="dialog"
              aria-label="Choose travel dates"
            >
              <div className="date-presets">
                <button
                  type="button"
                  className={!selectedDates.departure ? "active" : ""}
                  onClick={() => {
                    onDatesChange({ departure: "", returnDate: "" });
                    setDateError("");
                    setDateMenuOpen(false);
                  }}
                >
                  Anytime
                </button>
                <button type="button" onClick={() => applyPreset(14, 6)}>
                  In 2 weeks (6d)
                </button>
                <button type="button" onClick={() => applyPreset(30, 7)}>
                  Next month (7d)
                </button>
              </div>

              <div className="date-popover-inputs">
                <label>
                  <span>Departure</span>
                  <input
                    type="date"
                    min={todayISO}
                    value={draftDeparture}
                    onChange={(event) => {
                      setDraftDeparture(event.target.value);
                      setDateError("");
                    }}
                  />
                </label>
                <label>
                  <span>Return</span>
                  <input
                    type="date"
                    min={draftDeparture || todayISO}
                    value={draftReturn}
                    onChange={(event) => {
                      setDraftReturn(event.target.value);
                      setDateError("");
                    }}
                  />
                </label>
              </div>

              {dateError && (
                <p className="date-popover-error" role="alert">
                  {dateError}
                </p>
              )}

              <div className="date-popover-footer">
                <button
                  type="button"
                  className="date-clear-btn"
                  onClick={() => {
                    setDraftDeparture("");
                    setDraftReturn("");
                    onDatesChange({ departure: "", returnDate: "" });
                    setDateError("");
                    setDateMenuOpen(false);
                  }}
                >
                  Clear
                </button>
                <button
                  type="button"
                  className="primary-button date-apply-btn"
                  onClick={applyCustomDates}
                >
                  Apply dates
                </button>
              </div>
            </div>
          )}
        </div>

        <button className="search-button" type="submit">
          <Search size={18} />
          <span>Find a trip</span>
        </button>
      </form>

      <div className="hero-note">
        <span className="note-line" /> A DIFFERENT KIND OF GETAWAY
      </div>
    </section>
  );
}
