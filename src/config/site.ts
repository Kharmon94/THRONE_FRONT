// Public site configuration. Values come from build-time env (VITE_*) with
// known-good defaults. Nothing here is secret.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://www.thronetechnology.com").replace(/\/$/, "");
export const BLOG_URL = "https://blog.thronetechnology.com/";
export const PARTNER_URL = "https://blackcollar.io/";

export const CONTACT_PHONE = "347-659-3024";
export const CONTACT_PHONE_HREF = "tel:+13476593024";
export const CONTACT_EMAIL = "admin@thronetechnology.com";
export const CONTACT_EMAIL_HREF = "mailto:admin@thronetechnology.com";
export const CONTACT_HOURS = "Mon–Fri, 1:30–6:30 PM ET";
export const SERVICE_AREA_LABEL = "Serving New York City & Long Island";

// Google readiness placeholders — intentionally empty until Kyle creates the
// properties. No tracking or verification tag is emitted while these are unset.
//   VITE_GA4_MEASUREMENT_ID   e.g. G-XXXXXXXXXX (GA4 > Admin > Data streams)
//   Search Console: prefer DNS TXT verification (no code change needed).
export const GA4_MEASUREMENT_ID = (import.meta.env.VITE_GA4_MEASUREMENT_ID || "").trim();

// ---------------------------------------------------------------------------
// Booking destination: the ONE place every "Book a call" / "Schedule a
// Conversation" button points to.
//
// Default: the site's own appointment calendar at /appointments.
// Later, to send visitors to Black Collar's discovery calendar instead, set the
// build-time variable VITE_BOOKING_URL to that full https:// link and redeploy
// (or change DEFAULT_BOOKING_URL below). External links open in the same tab and
// get ?utm_source=throne-site added when they have no utm_source yet, plus the
// page's ref tag, so bookings from this site can be traced back.
// ---------------------------------------------------------------------------
export const INTERNAL_BOOKING_PATH = "/appointments";
const DEFAULT_BOOKING_URL = INTERNAL_BOOKING_PATH;
const configuredBookingUrl = (import.meta.env.VITE_BOOKING_URL || "").trim();
export const BOOKING_URL = configuredBookingUrl || DEFAULT_BOOKING_URL;
export const BOOKING_IS_EXTERNAL = /^https?:\/\//i.test(BOOKING_URL);

/** Booking link, optionally tagged with where on the site the click came from. */
export function bookingHref(ref?: string): string {
  const tag = (ref || "").trim();
  if (BOOKING_IS_EXTERNAL) {
    try {
      const url = new URL(BOOKING_URL);
      if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", "throne-site");
      if (tag && !url.searchParams.has("utm_content")) url.searchParams.set("utm_content", tag);
      return url.toString();
    } catch {
      return BOOKING_URL;
    }
  }
  if (!tag) return BOOKING_URL;
  const hashAt = BOOKING_URL.indexOf("#");
  const base = hashAt >= 0 ? BOOKING_URL.slice(0, hashAt) : BOOKING_URL;
  const hash = hashAt >= 0 ? BOOKING_URL.slice(hashAt) : "";
  const joiner = base.includes("?") ? "&" : "?";
  return base + joiner + "ref=" + encodeURIComponent(tag) + hash;
}

// Approved partner wording shown next to the main booking buttons.
export const BOOKING_PARTNER_LINE =
  "Free 15-minute call to look at what would bring you more bookings and cut manual work—websites, custom software, Shopify, integrations, AI automation or marketing. Run by our partner Black Collar.";
export const BOOKING_OFFER_LINE = "Ask about 3 months of marketing with no retainer.";
