import { CalendarDays } from "lucide-react";
import {
  BOOKING_OFFER_LINE,
  BOOKING_PARTNER_LINE,
  PARTNER_URL,
  bookingHref,
} from "../../config/site";

// Turns "our partner Black Collar" into a link to blackcollar.io.
function PartnerText({ text }: { text: string }) {
  const marker = "Black Collar";
  const at = text.indexOf(marker);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <a href={PARTNER_URL} target="_blank" rel="noopener" style={{ color: "var(--brand-gold)", textDecoration: "underline" }}>
        {marker}
      </a>
      {text.slice(at + marker.length)}
    </>
  );
}

export function BookingButton({
  refTag,
  label = "Book a free 15-minute call",
  className = "brand-btn",
}: {
  refTag?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a href={bookingHref(refTag)} className={className}>
      <CalendarDays size={16} aria-hidden="true" /> {label}
    </a>
  );
}

/** Partner + offer lines shown next to the main booking buttons. */
export function BookingPartnerNote({ align = "left" }: { align?: "left" | "center" }) {
  return (
    <div
      className={align === "center" ? "mt-4 mx-auto text-center" : "mt-4"}
      style={{ maxWidth: "40rem", color: "var(--brand-muted)", fontSize: "0.92rem", lineHeight: 1.65 }}
    >
      <p>
        <PartnerText text={BOOKING_PARTNER_LINE} />
      </p>
      <p className="mt-1" style={{ color: "var(--brand-gold-lt)", fontWeight: 600 }}>
        {BOOKING_OFFER_LINE}
      </p>
    </div>
  );
}
