const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "at",
  "for",
  "in",
  "of",
  "on",
  "or",
  "the",
  "to",
]);

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysISO(baseISO, daysToAdd) {
  const [year, month, day] = baseISO.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + daysToAdd);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatShortDate(iso) {
  if (!iso) return "";
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatDateRange(startISO, endISO) {
  if (!startISO && !endISO) return "Anytime";
  if (startISO && !endISO) return `From ${formatShortDate(startISO)}`;
  if (!startISO && endISO) return `Until ${formatShortDate(endISO)}`;
  return `${formatShortDate(startISO)} – ${formatShortDate(endISO)}`;
}

export function generateBookingReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `#RM-${suffix}`;
}

export function matchesSearch(item, rawQuery) {
  const trimmed = rawQuery.trim().toLowerCase();
  if (!trimmed) return true;

  const haystack = [
    item.name,
    item.country,
    item.region,
    item.description,
    item.badge,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (haystack.includes(trimmed)) return true;

  const rawTokens = trimmed.split(/\s+/).filter(Boolean);
  const meaningfulTokens = rawTokens.filter((token) => !STOP_WORDS.has(token));
  const tokensToMatch =
    meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;

  return tokensToMatch.every((token) => haystack.includes(token));
}
