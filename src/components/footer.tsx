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
            A thoughtful approach to dentistry.
            <br />A little more reason to smile.
          </p>
          <p>Anupparpalayam Pudur, Tiruppur</p>
        </div>
        <div>
          <h4>Explore</h4>
          {[
            ["Our story", "/about"],
            ["Smile journal", "/blog"],
            ["Clinic locations", "/locations"],
          ].map(([l, h]) => (
            <Link key={h} href={h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h4>Care for your smile</h4>
          {treatments.slice(2, 6).map((t) => (
            <Link key={t.slug} href={`/treatments/${t.slug}`}>
              {t.title}
            </Link>
          ))}
        </div>
        <div>
          <h4>Let’s connect</h4>
          <a href={`tel:${site.phone}`}>
            <Phone size={14} /> {site.phoneDisplay}
          </a>
          <a href={site.whatsapp}>WhatsApp the clinic</a>
          <p>{site.hours}</p>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          <BookingTrigger className="text-link">
            Request an appointment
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
