const KEYS = {
  SAVED_IDS: "roamly_saved_ids",
  BOOKINGS: "roamly_bookings",
  HOST_APPS: "roamly_host_applications",
  USER: "roamly_google_user",
  CLIENT_ID: "roamly_google_client_id",
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadSavedIds() {
  const value = readJSON(KEYS.SAVED_IDS, []);
  return Array.isArray(value) ? value : [];
}

export function saveSavedIds(ids) {
  writeJSON(KEYS.SAVED_IDS, ids);
}

export function loadBookings() {
  const value = readJSON(KEYS.BOOKINGS, []);
  return Array.isArray(value) ? value : [];
}

export function saveBookings(bookings) {
  writeJSON(KEYS.BOOKINGS, bookings);
}

export function loadHostApplications() {
  const value = readJSON(KEYS.HOST_APPS, []);
  return Array.isArray(value) ? value : [];
}

export function saveHostApplications(apps) {
  writeJSON(KEYS.HOST_APPS, apps);
}

export function loadUser() {
  return readJSON(KEYS.USER, null);
}

export function saveUser(user) {
  if (!user) {
    try {
      localStorage.removeItem(KEYS.USER);
    } catch {
      // ignore
    }
    return;
  }
  writeJSON(KEYS.USER, user);
}

export function loadStoredClientId() {
  try {
    return localStorage.getItem(KEYS.CLIENT_ID) || "";
  } catch {
    return "";
  }
}

export function saveStoredClientId(clientId) {
  try {
    if (clientId) {
      localStorage.setItem(KEYS.CLIENT_ID, clientId.trim());
    } else {
      localStorage.removeItem(KEYS.CLIENT_ID);
    }
  } catch {
    // ignore
  }
}
