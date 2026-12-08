import { CalendarDays, Trash2, X } from "lucide-react";
import Modal from "./Modal";
import { formatCurrency } from "../utils/format";

export default function BookingsModal({
  isOpen,
  bookings,
  onRemoveBooking,
  onClose,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="bookings-title"
      className="booking-modal"
    >
      <button
        type="button"
        className="modal-close icon-button"
        onClick={onClose}
        aria-label="Close my trips"
      >
        <X size={20} />
      </button>

      <div className="booking-heading">
        <div className="eyebrow">
          <span className="eyebrow-mark">✳</span> SAVED REQUESTS
        </div>
        <h2 id="bookings-title">
          Your upcoming
          <br />
          escapes.
        </h2>
        <p>
          {bookings.length === 0
            ? "You haven't requested any trips yet."
            : `${bookings.length} ${
                bookings.length === 1 ? "trip request" : "trip requests"
              } saved in this browser.`}
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="bookings-empty">
          <CalendarDays size={22} />
          <p>Pick any destination or curated journey to start planning.</p>
          <button
            type="button"
            className="primary-button full-button"
            onClick={onClose}
          >
            Explore places
          </button>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div className="booking-item-card" key={booking.id}>
              <img
                src={booking.destination.image}
                alt={booking.destination.name}
                className="booking-item-thumb"
              />
              <div className="booking-item-body">
                <div className="booking-item-top">
                  <strong>{booking.destination.name}</strong>
                  <span className="booking-ref-badge">{booking.id}</span>
                </div>
                <p className="booking-item-meta">
                  {booking.departure} — {booking.returnDate} ·{" "}
                  {booking.totalTravellers}{" "}
                  {booking.totalTravellers === 1 ? "guest" : "guests"}
                </p>
                <div className="booking-item-bottom">
                  <strong>{formatCurrency(booking.totalPrice)}</strong>
                  <button
                    type="button"
                    className="remove-booking-btn"
                    aria-label={`Cancel ${booking.destination.name} request`}
                    onClick={() => onRemoveBooking(booking.id)}
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
