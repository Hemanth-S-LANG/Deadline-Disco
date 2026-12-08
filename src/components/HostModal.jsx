import { useEffect, useState } from "react";
import { ArrowRight, Check, MapPin, X } from "lucide-react";
import Modal from "./Modal";
import { generateBookingReference } from "../utils/format";

export default function HostModal({ isOpen, user, onSubmitHost, onClose }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [location, setLocation] = useState("");
  const [hostType, setHostType] = useState("Boutique stay");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setName(user?.name || "");
    setEmail(user?.email || "");
    setLocation("");
    setHostType("Boutique stay");
    setNotes("");
    setError("");
    setSubmittedRef("");
  }, [isOpen, user]);

  const isDirty =
    !submittedRef &&
    (location.trim() !== "" ||
      notes.trim() !== "" ||
      name !== (user?.name || "") ||
      email !== (user?.email || ""));

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !location.trim()) {
      setError("Please fill in your name, email, and destination.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    const ref = generateBookingReference().replace("#RM-", "#HST-");
    onSubmitHost({
      id: ref,
      name: name.trim(),
      email: email.trim(),
      location: location.trim(),
      hostType,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    });
    setError("");
    setSubmittedRef(ref);
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      isDirty={isDirty}
      labelledBy="host-modal-title"
      className={
        submittedRef ? "booking-modal confirmation-modal" : "booking-modal"
      }
    >
      {({ requestClose }) =>
        submittedRef ? (
          <>
            <button
              type="button"
              className="modal-close icon-button"
              onClick={onClose}
              aria-label="Close host application"
            >
              <X size={20} />
            </button>
            <div className="confirmation-icon">
              <Check size={25} />
            </div>
            <div className="eyebrow centered-eyebrow">APPLICATION SAVED</div>
            <h2 id="host-modal-title">
              We&apos;d love to
              <br />
              hear your story.
            </h2>
            <p className="confirmation-lede">
              Thanks for sharing {location} with us. Our curation team reviews
              every place personally.
            </p>
            <div className="confirmation-summary">
              <div>
                <span>Host</span>
                <strong>{name}</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>{location}</strong>
              </div>
              <div>
                <span>Experience</span>
                <strong>{hostType}</strong>
              </div>
            </div>
            <button
              type="button"
              className="primary-button full-button"
              onClick={onClose}
            >
              Back to Roamly <ArrowRight size={17} />
            </button>
            <p className="confirmation-reference">Reference · {submittedRef}</p>
          </>
        ) : (
          <>
            <button
              type="button"
              className="modal-close icon-button"
              onClick={requestClose}
              aria-label="Close host form"
            >
              <X size={20} />
            </button>

            <div className="booking-heading">
              <div className="eyebrow">
                <span className="eyebrow-mark">✳</span> HOST WITH ROAMLY
              </div>
              <h2 id="host-modal-title">
                Share a place
                <br />
                worth knowing.
              </h2>
              <p>
                Tell us about your stay, local ritual, or small-group journey.
              </p>
            </div>

            <form className="booking-form host-form" onSubmit={handleSubmit} noValidate>
              <div className="date-fields">
                <label className="form-field">
                  <span>Your name</span>
                  <input
                    type="text"
                    placeholder="Maya Lin"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setError("");
                    }}
                  />
                </label>
                <label className="form-field">
                  <span>Email</span>
                  <input
                    type="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                  />
                </label>
              </div>

              <div className="date-fields host-second-row">
                <label className="form-field">
                  <span>
                    <MapPin size={15} /> Where is it?
                  </span>
                  <input
                    type="text"
                    placeholder="Oaxaca, Mexico"
                    value={location}
                    onChange={(event) => {
                      setLocation(event.target.value);
                      setError("");
                    }}
                  />
                </label>
                <label className="form-field">
                  <span>Offering type</span>
                  <select
                    value={hostType}
                    onChange={(event) => setHostType(event.target.value)}
                  >
                    <option value="Boutique stay">Boutique stay</option>
                    <option value="Local experience">Local experience</option>
                    <option value="Multi-day journey">Multi-day journey</option>
                  </select>
                </label>
              </div>

              <label className="form-field host-notes-field">
                <span>What makes it special?</span>
                <textarea
                  rows={3}
                  placeholder="Architecture, local hosts, slow mornings..."
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </label>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="primary-button full-button host-submit-btn"
              >
                Submit host inquiry <ArrowRight size={17} />
              </button>
            </form>
          </>
        )
      }
    </Modal>
  );
}
