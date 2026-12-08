import { useEffect, useRef, useState } from "react";
import { CheckCircle2, KeyRound, LogOut, ShieldCheck, X } from "lucide-react";
import Modal from "./Modal";
import {
  decodeGoogleJwt,
  getGoogleClientId,
  isPlaceholderClientId,
  waitForGoogleGsi,
} from "../utils/googleAuth";
import { loadStoredClientId, saveStoredClientId } from "../utils/storage";

export default function SignInModal({
  isOpen,
  user,
  bookingsCount,
  savedCount,
  onSignIn,
  onSignOut,
  onClose,
}) {
  const googleButtonRef = useRef(null);
  const [clientId, setClientId] = useState(() => getGoogleClientId());
  const [draftClientId, setDraftClientId] = useState(() => loadStoredClientId());
  const [gsiError, setGsiError] = useState("");
  const [gsiReady, setGsiReady] = useState(false);

  const envClientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || "").trim();
  const hasPlaceholderEnv = isPlaceholderClientId(envClientId);

  useEffect(() => {
    if (!isOpen) return;
    setClientId(getGoogleClientId());
    setGsiError("");
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || user || !clientId) {
      setGsiReady(false);
      return undefined;
    }

    let cancelled = false;

    async function mountGoogleButton() {
      try {
        const google = await waitForGoogleGsi();
        if (cancelled || !googleButtonRef.current) return;

        googleButtonRef.current.innerHTML = "";

        google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => {
            try {
              const profile = decodeGoogleJwt(response.credential);
              onSignIn(profile);
              setGsiError("");
            } catch (err) {
              setGsiError(
                err instanceof Error
                  ? err.message
                  : "Could not verify Google sign-in token."
              );
            }
          },
        });

        google.accounts.id.renderButton(googleButtonRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "pill",
          width: 320,
        });

        setGsiReady(true);
      } catch (err) {
        if (!cancelled) {
          setGsiError(
            err instanceof Error
              ? err.message
              : "Unable to initialize Google Sign-In."
          );
        }
      }
    }

    mountGoogleButton();

    return () => {
      cancelled = true;
    };
  }, [isOpen, user, clientId, onSignIn]);

  function handleSaveClientId(event) {
    event.preventDefault();
    const cleaned = draftClientId.trim();
    if (!cleaned || isPlaceholderClientId(cleaned)) {
      setGsiError(
        "Enter your real Google OAuth Client ID from Google Cloud Console (e.g. 1234567890-abc.apps.googleusercontent.com)."
      );
      return;
    }
    saveStoredClientId(cleaned);
    setClientId(cleaned);
    setGsiError("");
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="signin-title"
      className="booking-modal auth-modal"
    >
      <button
        type="button"
        className="modal-close icon-button"
        onClick={onClose}
        aria-label="Close sign in"
      >
        <X size={20} />
      </button>

      {user ? (
        <div className="account-profile-view">
          <div className="eyebrow">
            <span className="eyebrow-mark">✳</span> SIGNED IN WITH GOOGLE
          </div>
          <div className="profile-header">
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                className="profile-avatar-lg"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="profile-avatar-lg profile-avatar-fallback">
                {user.givenName?.[0]?.toUpperCase() || "R"}
              </div>
            )}
            <div>
              <h2 id="signin-title">{user.name}</h2>
              <p className="profile-email">
                {user.email}{" "}
                {user.emailVerified && (
                  <CheckCircle2 size={14} className="verified-icon" />
                )}
              </p>
            </div>
          </div>

          <div className="confirmation-summary">
            <div>
              <span>Saved places</span>
              <strong>{savedCount}</strong>
            </div>
            <div>
              <span>Trip requests</span>
              <strong>{bookingsCount}</strong>
            </div>
          </div>

          <button
            type="button"
            className="primary-button full-button signout-button"
            onClick={() => {
              onSignOut();
              onClose();
            }}
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>
      ) : (
        <div className="auth-modal-content">
          <div className="booking-heading">
            <div className="eyebrow">
              <span className="eyebrow-mark">✳</span> WELCOME BACK
            </div>
            <h2 id="signin-title">
              Sign in to
              <br />
              Roamly.
            </h2>
            <p>
              Save your favourite escapes and keep your trip requests synced
              with your Google account.
            </p>
          </div>

          {clientId ? (
            <div className="google-signin-box">
              <div ref={googleButtonRef} className="google-btn-slot" />
              {!gsiReady && !gsiError && (
                <p className="gsi-loading">Loading Google Sign-In…</p>
              )}
              {gsiError && (
                <p className="form-error" role="alert">
                  {gsiError}
                </p>
              )}

              {(!envClientId || hasPlaceholderEnv) && (
                <button
                  type="button"
                  className="secondary-link-button"
                  onClick={() => {
                    saveStoredClientId("");
                    setClientId("");
                    setGsiError("");
                  }}
                >
                  Change Google OAuth Client ID
                </button>
              )}
            </div>
          ) : (
            <div className="google-setup-card">
              <div className="google-setup-header">
                <KeyRound size={16} />
                <strong>Connect your Google OAuth Client ID</strong>
              </div>
              {hasPlaceholderEnv && (
                <p className="form-error" role="alert">
                  Your <code>.env</code> still has the placeholder{" "}
                  <code>{envClientId}</code>. Replace it with a real Client ID
                  from Google Cloud Console (or paste one below).
                </p>
              )}
              <p>
                Real Google Sign-In requires a Google Cloud Web OAuth Client ID
                with <code>{window.location.origin}</code> added to{" "}
                <strong>Authorized JavaScript origins</strong>.
              </p>
              <ol>
                <li>
                  Open Google Cloud Console → APIs &amp; Services → Credentials.
                </li>
                <li>
                  Create an <strong>OAuth 2.0 Client ID</strong> (Web
                  application) and authorize{" "}
                  <code>{window.location.origin}</code>.
                </li>
                <li>
                  Paste the Client ID below (or set{" "}
                  <code>VITE_GOOGLE_CLIENT_ID</code> in <code>.env</code>).
                </li>
              </ol>

              <form onSubmit={handleSaveClientId} className="client-id-form">
                <input
                  type="text"
                  aria-label="Google OAuth Client ID"
                  placeholder="1234567890-xxxx.apps.googleusercontent.com"
                  value={draftClientId}
                  onChange={(event) => {
                    setDraftClientId(event.target.value);
                    setGsiError("");
                  }}
                />
                <button type="submit" className="primary-button full-button">
                  Enable Google Sign-In
                </button>
              </form>

              {gsiError && (
                <p className="form-error" role="alert">
                  {gsiError}
                </p>
              )}
            </div>
          )}

          <p className="booking-reassurance">
            <ShieldCheck size={14} /> Authenticated directly via Google Identity
            Services
          </p>
        </div>
      )}
    </Modal>
  );
}
