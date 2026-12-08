import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  CalendarCheck,
  Compass,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function Header({
  user,
  bookingsCount,
  savedCount,
  onOpenSignIn,
  onOpenHost,
  onOpenBookings,
  onShowSaved,
  onSignOut,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  useEffect(() => {
    function handleOutside(event) {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Roamly home">
        <span className="brand-mark">
          <Compass size={21} strokeWidth={2.2} />
        </span>
        roamly
        <span className="brand-period">.</span>
      </a>

      <button
        type="button"
        className="menu-toggle icon-button"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
        <a href="#destinations" onClick={() => setMenuOpen(false)}>
          Explore
        </a>
        <a href="#experiences" onClick={() => setMenuOpen(false)}>
          Experiences
        </a>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          Our story
        </a>
        <button
          type="button"
          className="mobile-nav-action"
          onClick={() => {
            setMenuOpen(false);
            onOpenBookings();
          }}
        >
          My trips {bookingsCount > 0 ? `(${bookingsCount})` : ""}
        </button>
        {user ? (
          <button
            type="button"
            className="mobile-nav-action"
            onClick={() => {
              setMenuOpen(false);
              onOpenSignIn();
            }}
          >
            Account ({user.givenName})
          </button>
        ) : (
          <button
            type="button"
            className="mobile-nav-action"
            onClick={() => {
              setMenuOpen(false);
              onOpenSignIn();
            }}
          >
            Sign in with Google
          </button>
        )}
      </nav>

      <div className="header-actions">
        {bookingsCount > 0 && (
          <button
            type="button"
            className="sign-in trips-pill"
            onClick={onOpenBookings}
          >
            <CalendarCheck size={14} />
            <span>My trips ({bookingsCount})</span>
          </button>
        )}

        {user ? (
          <div className="account-menu-wrap" ref={accountRef}>
            <button
              type="button"
              className="account-pill"
              aria-expanded={accountOpen}
              aria-haspopup="menu"
              onClick={() => setAccountOpen((prev) => !prev)}
            >
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  className="account-avatar"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="account-avatar-fallback">
                  {user.givenName?.[0]?.toUpperCase() || "R"}
                </span>
              )}
              <span className="account-name">{user.givenName}</span>
            </button>

            {accountOpen && (
              <div className="account-dropdown" role="menu">
                <div className="account-dropdown-header">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setAccountOpen(false);
                    onOpenBookings();
                  }}
                >
                  <CalendarCheck size={14} />
                  <span>My bookings ({bookingsCount})</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setAccountOpen(false);
                    onShowSaved();
                  }}
                >
                  <Bookmark size={14} />
                  <span>Saved places ({savedCount})</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="sign-out-item"
                  onClick={() => {
                    setAccountOpen(false);
                    onSignOut();
                  }}
                >
                  <LogOut size={14} />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="sign-in"
            onClick={onOpenSignIn}
          >
            Sign in
          </button>
        )}

        <button
          type="button"
          className="host-link"
          onClick={onOpenHost}
        >
          Become a host <ArrowUpRight size={14} />
        </button>
      </div>
    </header>
  );
}
