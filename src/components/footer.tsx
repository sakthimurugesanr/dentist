import Link from "next/link";
import { Phone } from "lucide-react";
import { BookingTrigger } from "@/components/booking";
import { Tooth } from "@/components/ui/tooth";
import { site, treatments } from "@/data/content";

export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand">
            <Tooth size={32} />
            <span>
              RM<small>DENTAL CARE</small>
            </span>
          </Link>
          <p>
            Dental check-ups, restorative care, and orthodontics in Tiruppur.
          </p>
          <p>Anupparpalayam Pudur, Tiruppur</p>
        </div>
        <div>
          <h2>Explore</h2>
          {[
            ["About the clinic", "/about"],
            ["Dental team", "/dentists"],
            ["Clinic gallery", "/gallery"],
            ["Dental journal", "/blog"],
            ["Clinic locations", "/locations"],
          ].map(([l, h]) => (
            <Link key={h} href={h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h2>Treatments</h2>
          {treatments.slice(2, 6).map((t) => (
            <Link key={t.slug} href={`/treatments/${t.slug}`}>
              {t.title}
            </Link>
          ))}
        </div>
        <div>
          <h2>Contact the clinic</h2>
          <a href={`tel:${site.phone}`}>
            <Phone size={14} /> {site.phoneDisplay}
          </a>
          <a href={site.whatsapp}>WhatsApp the clinic</a>
          <p>{site.hours}</p>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          <BookingTrigger className="text-link">
            Book appointment
          </BookingTrigger>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} RM Dental Care</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cancellation">Cancellation</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
      </div>
    </footer>
  );
}
