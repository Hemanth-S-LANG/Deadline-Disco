import { useCallback, useState } from "react";
import BookingModal from "./components/BookingModal";
import BookingsModal from "./components/BookingsModal";
import DestinationGrid from "./components/DestinationGrid";
import ExperiencesSection from "./components/ExperiencesSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HostModal from "./components/HostModal";
import SignInModal from "./components/SignInModal";
import StoryBanner from "./components/StoryBanner";
import TrustStrip from "./components/TrustStrip";
import { disableGoogleAutoSelect } from "./utils/googleAuth";
import {
  loadBookings,
  loadHostApplications,
  loadSavedIds,
  loadUser,
  saveBookings,
  saveHostApplications,
  saveSavedIds,
  saveUser,
} from "./utils/storage";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState("All places");
  const [selectedDates, setSelectedDates] = useState({
    departure: "",
    returnDate: "",
  });

  const [savedIds, setSavedIds] = useState(() => loadSavedIds());
  const [bookings, setBookings] = useState(() => loadBookings());
  const [hostApps, setHostApps] = useState(() => loadHostApplications());
  const [user, setUser] = useState(() => loadUser());

  const [bookingTarget, setBookingTarget] = useState(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [hostOpen, setHostOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);

  function handleToggleSave(id) {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveSavedIds(next);
      return next;
    });
  }

  function handleConfirmBooking(newBooking) {
    setBookings((prev) => {
      const next = [newBooking, ...prev];
      saveBookings(next);
      return next;
    });
  }

  function handleRemoveBooking(bookingId) {
    setBookings((prev) => {
      const next = prev.filter((item) => item.id !== bookingId);
      saveBookings(next);
      return next;
    });
  }

  function handleSubmitHost(application) {
    const next = [application, ...hostApps];
    setHostApps(next);
    saveHostApplications(next);
  }

  const handleSignIn = useCallback((profile) => {
    setUser(profile);
    saveUser(profile);
  }, []);

  const handleSignOut = useCallback(() => {
    disableGoogleAutoSelect();
    setUser(null);
    saveUser(null);
  }, []);

  function handleClearSearch() {
    setSearchQuery("");
    setActiveRegion("All places");
  }

  function handleShowSaved() {
    setSearchQuery("");
    setActiveRegion(savedIds.length > 0 ? "Saved" : "All places");
    document
      .getElementById("destinations")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Header
        user={user}
        bookingsCount={bookings.length}
        savedCount={savedIds.length}
        onOpenSignIn={() => setSignInOpen(true)}
        onOpenHost={() => setHostOpen(true)}
        onOpenBookings={() => setBookingsOpen(true)}
        onShowSaved={handleShowSaved}
        onSignOut={handleSignOut}
      />

      <main>
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedDates={selectedDates}
          onDatesChange={setSelectedDates}
        />

        <TrustStrip />

        <DestinationGrid
          searchQuery={searchQuery}
          activeRegion={activeRegion}
          onRegionChange={setActiveRegion}
          onClearSearch={handleClearSearch}
          onResetAll={handleClearSearch}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onBook={setBookingTarget}
        />

        <StoryBanner />

        <ExperiencesSection onBook={setBookingTarget} />
      </main>

      <Footer onOpenHost={() => setHostOpen(true)} />

      <BookingModal
        destination={bookingTarget}
        initialDates={selectedDates}
        user={user}
        onClose={() => setBookingTarget(null)}
        onConfirmBooking={handleConfirmBooking}
        onOpenBookings={() => setBookingsOpen(true)}
      />

      <SignInModal
        isOpen={signInOpen}
        user={user}
        bookingsCount={bookings.length}
        savedCount={savedIds.length}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onClose={() => setSignInOpen(false)}
      />

      <HostModal
        isOpen={hostOpen}
        user={user}
        onSubmitHost={handleSubmitHost}
        onClose={() => setHostOpen(false)}
      />

      <BookingsModal
        isOpen={bookingsOpen}
        bookings={bookings}
        onRemoveBooking={handleRemoveBooking}
        onClose={() => setBookingsOpen(false)}
      />
    </>
  );
}
