// Booking source tracking (frontend only, no API or database change).
//
// When a visitor arrives with a tag in the URL (?ref=, ?utm_source=,
// ?utm_medium=, ?utm_campaign=, ?utm_content=) or from another site, the tag is
// remembered for the browser tab. When they book through the site's calendar,
// a short "[Source: ...]" line is added to the booking notes, which the admin
// already sees on each appointment. Nothing is stored if there is no tag.

const KEY = "throne_booking_source";
const MAX_PART = 80;

export interface BookingSource {
  ref?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  referrer?: string;
  page?: string;
}

function clean(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  // Keep letters, numbers and simple punctuation; drop anything else.
  const v = value.replace(/[^\w\-.:/ ]+/g, "").trim().slice(0, MAX_PART);
  return v || undefined;
}

function read(): BookingSource {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as BookingSource) : {};
  } catch {
    return {};
  }
}

function write(source: BookingSource) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(source));
  } catch {
    // Storage can be unavailable (private mode); source tracking is optional.
  }
}

/** Call once on page load. Safe to call on every page. */
export function captureBookingSource(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const found: BookingSource = {};
  for (const k of ["ref", "utm_source", "utm_medium", "utm_campaign", "utm_content"] as const) {
    const v = clean(params.get(k));
    if (v) found[k] = v;
  }
  if (Object.keys(found).length === 0) {
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.host && ref.host !== window.location.host) found.referrer = clean(ref.host);
    } catch {
      // ignore malformed referrers
    }
  }
  if (Object.keys(found).length === 0) return;
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  write({ ...read(), ...found, page: clean(path) });
}

/**
 * Builds the notes value to send with a booking: the visitor's notes, plus an
 * optional "How did you hear about us?" answer and the captured source tag.
 * Stays within the API's 4000-character notes limit.
 */
export function notesWithSource(notes: string, heard?: string): string | undefined {
  const src = read();
  const parts: string[] = [];
  const h = clean(heard);
  if (h) parts.push("heard: " + h);
  for (const k of ["ref", "utm_source", "utm_medium", "utm_campaign", "utm_content", "referrer"] as const) {
    if (src[k]) parts.push(k + "=" + src[k]);
  }
  if (parts.length && src.page) parts.push("landed=" + src.page);
  const base = (notes || "").trim();
  if (parts.length === 0) return base || undefined;
  const line = "[Source: " + parts.join("; ") + "]";
  const room = 4000 - line.length - 2;
  const trimmedBase = base.length > room ? base.slice(0, Math.max(room, 0)) : base;
  return trimmedBase ? trimmedBase + "\n\n" + line : line;
}
