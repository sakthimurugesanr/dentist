import { BookingTrigger } from "@/components/booking";
import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/content";

export function ClinicVisit() {
  return (
    <div className="clinic-visit">
      <h2>Visit RM Dental Care</h2>
      <address>{site.address}</address>
      <p>{site.hours}</p>
      <p>
        Women-owned clinic with onsite services and a restroom. Google Pay
        accepted.
      </p>
      <div className="hero-actions">
        <a className="button" href={site.directions}>
          Get directions
        </a>
        <a className="plain-link" href={site.listing}>
          View on Justdial
        </a>
      </div>
    </div>
  );
}

export function ClinicBooking() {
  return (
    <div className="hero-actions clinic-booking">
      <a className="button" href={`tel:${site.phone}`}>
        Call {site.phoneDisplay}
      </a>
      <a className="button secondary" href={site.whatsapp}>
        WhatsApp the clinic
      </a>
    </div>
  );
}

export function MobileBookingBar() {
  return (
    <nav className="mobile-booking-bar" aria-label="Quick appointment actions">
      <a
        href={`tel:${site.phone}`}
        aria-label={`Call RM Dental Care at ${site.phoneDisplay}`}
      >
        <Phone size={18} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a href={site.whatsapp}>
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <BookingTrigger className="mobile-booking-trigger">
        <CalendarDays size={18} aria-hidden="true" />
        <span>Book appointment</span>
      </BookingTrigger>
    </nav>
  );
}
