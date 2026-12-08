import { loadStoredClientId } from "./storage";

export function isPlaceholderClientId(clientId) {
  const value = (clientId || "").trim();
  if (!value) return false;
  return (
    value.includes("YOUR_CLIENT_ID") ||
    !/^\d+-[a-z0-9._-]+\.apps\.googleusercontent\.com$/i.test(value)
  );
}

export function getGoogleClientId() {
  const envId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || "").trim();
  if (envId && !isPlaceholderClientId(envId)) return envId;
  const stored = loadStoredClientId().trim();
  return stored && !isPlaceholderClientId(stored) ? stored : "";
}

export function decodeGoogleJwt(token) {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new Error("Invalid Google credential token.");
  }

  const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  const json = new TextDecoder().decode(bytes);
  const payload = JSON.parse(json);

  return {
    sub: payload.sub,
    name: payload.name || payload.email,
    givenName: payload.given_name || payload.name || "Traveller",
    email: payload.email,
    picture: payload.picture || "",
    emailVerified: Boolean(payload.email_verified),
    expiresAt: payload.exp ? payload.exp * 1000 : null,
  };
}

export function waitForGoogleGsi(timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) {
      resolve(window.google);
      return;
    }

    const start = Date.now();
    const interval = window.setInterval(() => {
      if (window.google?.accounts?.id) {
        window.clearInterval(interval);
        resolve(window.google);
      } else if (Date.now() - start > timeoutMs) {
        window.clearInterval(interval);
        reject(
          new Error(
            "Google Sign-In script failed to load. Check your internet connection or ad blocker."
          )
        );
      }
    }, 100);
  });
}

export function disableGoogleAutoSelect() {
  try {
    window.google?.accounts?.id?.disableAutoSelect();
  } catch {
    // ignore if GSI is unavailable
  }
}
