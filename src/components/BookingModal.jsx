import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import Modal from "./Modal";
import {
  formatCurrency,
  generateBookingReference,
  getTodayISO,
} from "../utils/format";

function stepCount(setter, current, delta, min = 0, max = 9) {
  setter(Math.min(max, Math.max(min, current + delta)));
}

export default function BookingModal({
  destination,
  initialDates,
  user,
  onClose,
  onConfirmBooking,
  onOpenBookings,
}) {
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [departure, setDeparture] = useState(initialDates?.departure || "");
  const [returnDate, setReturnDate] = useState(initialDates?.returnDate || "");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const todayISO = getTodayISO();

  useEffect(() => {
    setAdults(2);
    setChildren(0);
    setInfants(0);
    setDeparture(initialDates?.departure || "");
    setReturnDate(initialDates?.returnDate || "");
    setError("");
    setConfirmation(null);
  }, [destination, initialDates]);

  if (!destination) return null;

  const payingTravellers = adults + children;
  const totalTravellers = adults + children + infants;
  const estimatedTotal = destination.price * payingTravellers;

  const isDirty =
    !confirmation &&
    (departure !== (initialDates?.departure || "") ||
      returnDate !== (initialDates?.returnDate || "") ||
      adults !== 2 ||
      children !== 0 ||
      infants !== 0);

  function handleSubmit(event) {
    event.preventDefault();

    if (!departure || !returnDate) {
      setError("Choose your departure and return dates to continue.");
      return;
    }

    if (departure < todayISO) {
      setError("Departure date cannot be in the past.");
      return;
    }

    if (returnDate < departure) {
      setError("Return date cannot be earlier than your departure date.");
      return;
    }

    if (returnDate === departure) {
      setError("Return date must be at least one day after departure.");
      return;
    }

    setError("");

    const bookingRecord = {
      id: generateBookingReference(),
      destination: {
        id: destination.id,
        name: destination.name,
        country: destination.country,
        days: destination.days,
        price: destination.price,
        image: destination.image,
      },
      departure,
      returnDate,
      adults,
      children,
      infants,
      payingTravellers,
      totalTravellers,
      totalPrice: estimatedTotal,
      bookedBy: user?.email || null,
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(bookingRecord);
    setConfirmation(bookingRecord);
  }

  const travellerSummary =
    infants > 0
      ? `${totalTravellers} ${totalTravellers === 1 ? "person" : "people"} (${infants} ${
          infants === 1 ? "infant" : "infants"
        } free)`
      : `${totalTravellers} ${totalTravellers === 1 ? "person" : "people"}`;

  return (
    <Modal
      isOpen={Boolean(destination)}
      onClose={onClose}
      isDirty={isDirty}
      labelledBy={confirmation ? "confirmation-title" : "booking-title"}
      className={
        confirmation ? "booking-modal confirmation-modal" : "booking-modal"
      }
    >
      {({ requestClose }) =>
        confirmation ? (
          <>
            <button
              type="button"
              className="modal-close icon-button"
              onClick={onClose}
              aria-label="Close confirmation"
            >
              <X size={20} />
            </button>

            <div className="confirmation-icon">
              <Check size={25} />
            </div>
            <div className="eyebrow centered-eyebrow">IT&apos;S HAPPENING</div>
            <h2 id="confirmation-title">
              Your next chapter
              <br />
              is calling.
            </h2>
            <p className="confirmation-lede">
              We&apos;ve saved your trip request locally
              {user ? ` for ${user.email}` : ""}. You can review it anytime
              under My trips.
            </p>

            <div className="confirmation-summary">
              <div>
                <span>Destination</span>
                <strong>
                  {confirmation.destination.name},{" "}
                  {confirmation.destination.country}
                </strong>
              </div>
              <div>
                <span>Dates</span>
                <strong>
                  {confirmation.departure} — {confirmation.returnDate}
                </strong>
              </div>
              <div>
                <span>Travellers</span>
                <strong>{travellerSummary}</strong>
              </div>
              <div>
                <span>Estimated total</span>
                <strong>{formatCurrency(confirmation.totalPrice)}</strong>
              </div>
            </div>

            <button
              type="button"
              className="primary-button full-button"
              onClick={onClose}
            >
              Back to exploring <ArrowRight size={17} />
            </button>

            <button
              type="button"
              className="secondary-link-button"
              onClick={() => {
                onClose();
                onOpenBookings();
              }}
            >
              View saved trips
            </button>

            <p className="confirmation-reference">
              Reference · {confirmation.id}
            </p>
          </>
        ) : (
          <>
            <button
              type="button"
              className="modal-close icon-button"
              onClick={requestClose}
              aria-label="Close booking"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="back-link"
              onClick={requestClose}
            >
              <ArrowLeft size={15} /> Keep exploring
            </button>

            <div className="booking-heading">
              <div className="eyebrow">
                <span className="eyebrow-mark">✳</span> LET&apos;S MAKE IT
                HAPPEN
              </div>
              <h2 id="booking-title">
                A little more
                <br />
                {destination.name}.
              </h2>
              <p>
                {destination.country} <span>·</span> {destination.days}{" "}
                {destination.type === "package" ? "nights" : "days"}{" "}
                <span>·</span> from {formatCurrency(destination.price)} / person
              </p>
            </div>

            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="date-fields">
                <label className="form-field">
                  <span>
                    <CalendarDays size={16} /> Departure
                  </span>
                  <input
                    aria-label="Departure date"
                    type="date"
                    min={todayISO}
                    value={departure}
                    onChange={(event) => {
                      const nextDep = event.target.value;
                      setDeparture(nextDep);
                      if (returnDate && nextDep && returnDate < nextDep) {
                        setReturnDate("");
                      }
                      setError("");
                    }}
                  />
                </label>

                <label className="form-field">
                  <span>
                    <CalendarDays size={16} /> Return
                  </span>
                  <input
                    aria-label="Return date"
                    type="date"
                    min={departure || todayISO}
                    value={returnDate}
                    onChange={(event) => {
                      setReturnDate(event.target.value);
                      setError("");
                    }}
                  />
                </label>
              </div>

              <div className="traveller-panel">
                <div className="traveller-panel-heading">
                  <span>
                    <Users size={16} /> Travellers
                  </span>
                  <strong>
                    {totalTravellers}{" "}
                    {totalTravellers === 1 ? "traveller" : "travellers"}
                    {infants > 0 ? " · infants free" : ""}
                  </strong>
                </div>

                {[
                  ["Adults", "Ages 13+", adults, setAdults, 1],
                  ["Children", "Ages 2–12", children, setChildren, 0],
                  ["Infants", "Under 2 · travels free", infants, setInfants, 0],
                ].map(([label, sublabel, count, setter, min]) => (
                  <div className="traveller-row" key={label}>
                    <div>
                      <strong>{label}</strong>
                      <span>{sublabel}</span>
                    </div>
                    <div className="stepper">
                      <button
                        type="button"
                        aria-label={`Remove ${label.toLowerCase()}`}
                        disabled={count <= min}
                        onClick={() => stepCount(setter, count, -1, min)}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{count}</span>
                      <button
                        type="button"
                        aria-label={`Add ${label.toLowerCase()}`}
                        onClick={() => stepCount(setter, count, 1, min)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <div className="booking-total">
                <span>
                  Estimated from ({payingTravellers}{" "}
                  {payingTravellers === 1 ? "paying guest" : "paying guests"})
                </span>
                <strong>{formatCurrency(estimatedTotal)}</strong>
              </div>

              <button type="submit" className="primary-button full-button">
                Continue to booking <ArrowRight size={17} />
              </button>

              <p className="booking-reassurance">
                <ShieldCheck size={14} /> No payment needed today
              </p>
            </form>
          </>
        )
      }
    </Modal>
  );
}
