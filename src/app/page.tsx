import {
  CalendarDays,
  Quote,
  Clock,
  MapPin,
  MessageCircle,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClinicBooking, ClinicVisit } from "@/components/clinic-visit";
import { BookingTrigger } from "@/components/booking";
import { HeroBanner, ReviewRows } from "@/components/home/home-sections";
import { HeroQuotes, HomeSectionMotion } from "@/components/home/home-motion";
import { FAQ } from "@/components/common";
import { Tooth } from "@/components/ui/tooth";
import {
  appointmentWindows,
  clinicPhotos,
  reviews,
  site,
  treatments,
  treatmentCatalogue,
  treatmentCategories,
} from "@/data/content";
import { treatmentGuides } from "@/data/treatment-guides";

const sectionLinks = [
  ["welcome", "Welcome"],
  ["treatments", "Treatments"],
  ["reviews", "Reviews"],
  ["visit", "Visit"],
  ["dental-tips", "Dental tips"],
  ["booking", "Booking"],
];

const dentalTips = [
  [
    "Brush morning and night",
    "Use fluoride toothpaste and spend about two minutes cleaning all the surfaces of your teeth.",
  ],
  [
    "Clean between teeth daily",
    "Use floss or an interdental brush to reach areas your toothbrush misses.",
  ],
  [
    "Ask about your next check-up",
    "Your dentist can recommend a check-up schedule based on your teeth and gums.",
  ],
];

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <HomeSectionMotion />
      <HeroBanner>
        <div className="container hero-grid" data-home-reveal>
          <div className="hero-copy">
            <span className="eyebrow">
              <MapPin size={16} aria-hidden="true" /> ANUPPARPALAYAM PUDUR,
              TIRUPPUR
            </span>
            <h1 className="sr-only">RM Dental Care</h1>
            <p>
              Dental check-ups, cleaning, and specialist care on
              Avinashi–Tiruppur Road.
            </p>
            <HeroQuotes />
            <div className="hero-actions">
              <BookingTrigger>
                <CalendarDays size={17} aria-hidden="true" /> Book appointment
              </BookingTrigger>
              <a className="button secondary" href={site.whatsapp}>
                <MessageCircle size={17} aria-hidden="true" /> WhatsApp
              </a>
            </div>
            <a className="clinic-rating" href="#reviews">
              <Star size={18} fill="currentColor" aria-hidden="true" />
              <strong>{site.rating} / 5</strong> from {reviews.length} Google
              reviews
            </a>
          </div>
        </div>
      </HeroBanner>

      <section
        data-home-reveal
        className="clinic-welcome"
        id="welcome"
        aria-labelledby="clinic-welcome-title"
      >
        <div className="container hero-grid">
          <div className="hero-copy">
            <h2 id="clinic-welcome-title">Welcome to RM Dental Care</h2>
            <p>
              We’re a women-owned dental clinic in Anupparpalayam Pudur,
              Tiruppur. You’ll find us at Kalaivani Theatre on Avinashi–Tiruppur
              Road, opposite Priya Mess.
            </p>
            <p>
              Visit us for check-ups, cleaning, fillings, root canal treatment,
              braces, clear aligners, and tooth replacement options. Call or
              WhatsApp to ask about treatment costs or visiting specialists.
            </p>
            <div className="hero-actions">
              <a className="button secondary" href={site.directions}>
                Get directions
              </a>
              <Link className="plain-link" href="/gallery">
                View clinic photos
              </Link>
            </div>
          </div>
        </div>
        <div className="clinic-hero-media">
          <Image
            className="clinic-hero-background"
            src={clinicPhotos.room.src}
            alt={clinicPhotos.room.alt}
            fill
            sizes="100vw"
          />
        </div>
      </section>

      <nav
        data-home-reveal
        className="container home-section-links"
        aria-label="Jump to a homepage section"
      >
        {sectionLinks.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            <span aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>

      <section
        data-home-reveal
        className="container home-clinic-facts"
        aria-label="The clinic at a glance"
      >
        <dl>
          <div>
            <dt>Days open each week</dt>
            <dd>7</dd>
          </div>
          <div>
            <dt>Listed treatment options</dt>
            <dd>{treatments.length}</dd>
          </div>
          <div>
            <dt>Google reviews</dt>
            <dd>{reviews.length}</dd>
          </div>
          <div>
            <dt>Google rating out of 5</dt>
            <dd>{site.rating}</dd>
          </div>
        </dl>
      </section>

      <div className="clinic-quick-info" data-home-reveal>
        <div className="container">
          <a href="#visit">
            <Clock size={20} aria-hidden="true" />
            <span>
              <strong>Open daily</strong>
              <small>{appointmentWindows.join(" · ")}</small>
            </span>
          </a>
          <a href={site.directions}>
            <MapPin size={20} aria-hidden="true" />
            <span>
              <strong>Find the clinic</strong>
              <small>Kalaivani Theatre, opposite Priya Mess</small>
            </span>
          </a>
          <a href="#treatments">
            <Tooth size={22} aria-hidden="true" />
            <span>
              <strong>Explore treatments</strong>
              <small>Cleaning, braces, and more</small>
            </span>
          </a>
        </div>
      </div>

      <section
        data-home-reveal
        className="section container"
        id="treatments"
        aria-labelledby="treatments-title"
      >
        <h2 id="treatments-title">Dental treatments</h2>
        <p>
          Browse by specialty. Contact the clinic about services marked “Confirm
          availability.”
        </p>
        {treatmentCategories.map((category) => (
          <section className="home-treatment-category-group" key={category}>
            <h3>{category}</h3>
            <div className="home-treatment-grid">
              {treatmentCatalogue
                .filter((treatment) => treatment.category === category)
                .map((treatment) => {
                  const guide = treatmentGuides[treatment.slug];
                  return (
                    <details className="home-treatment" key={treatment.slug}>
                      <summary>
                        <span className="tooth-icon">
                          <Tooth size={23} aria-hidden="true" />
                        </span>
                        <span>
                          <span className="home-treatment-category">
                            {treatment.requiresConfirmation
                              ? "Confirm availability"
                              : treatment.category}
                          </span>
                          <span className="home-treatment-title">
                            {treatment.title}
                          </span>
                        </span>
                        <span
                          className="treatment-disclosure"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="home-treatment-content">
                        <p>{guide?.overview ?? treatment.description}</p>
                        {guide && (
                          <>
                            <h3>What you might notice</h3>
                            <ul>
                              {guide.signs.map((sign) => (
                                <li key={sign}>{sign}</li>
                              ))}
                            </ul>
                            <p>
                              A dental examination can help identify the cause
                              and guide your treatment options.
                            </p>
                          </>
                        )}
                        <Link className="text-link" href={treatment.href}>
                          {treatment.href === "/contact"
                            ? "Contact the clinic"
                            : "Read the treatment guide"}
                        </Link>
                      </div>
                    </details>
                  );
                })}
            </div>
          </section>
        ))}
      </section>

      <section
        data-home-reveal
        className="home-quote container"
        aria-label="Our approach to dental care"
      >
        <div className="home-quote-panel">
          <div className="home-quote-media">
            <Image
              src="/clinic/smile-girl.webp"
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 60vw"
            />
          </div>
          <div className="home-quote-copy">
            <Quote size={32} aria-hidden="true" />
            <blockquote>
              Good dental care starts with listening, clear answers, and a plan
              you feel comfortable with.
            </blockquote>
            <p>RM Dental Care</p>
            <BookingTrigger>
              <CalendarDays size={18} aria-hidden="true" /> Book appointment
            </BookingTrigger>
          </div>
        </div>
      </section>

      <section
        data-home-reveal
        className="section soft-section"
        id="reviews"
        aria-labelledby="reviews-title"
      >
        <div className="container">
          <h2 id="reviews-title">What patients say</h2>
          <p className="review-stars">
            <Star size={18} fill="currentColor" aria-hidden="true" />
            <strong>{site.rating} out of 5</strong> from {reviews.length} Google
            reviews
          </p>
          <ReviewRows />
        </div>
      </section>

      <section
        data-home-reveal
        className="section container clinic-visit-grid home-visit"
        id="visit"
      >
        <ClinicVisit />
        <iframe
          className="home-clinic-map"
          title="Map showing RM Dental Care in Anupparpalayam Pudur, Tiruppur"
          src={`https://www.google.com/maps?q=${encodeURIComponent(`${site.name}, ${site.address}`)}&output=embed`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </section>
      <section
        data-home-reveal
        className="section soft-section"
        aria-labelledby="first-visit-title"
      >
        <div className="container">
          <h2 id="first-visit-title">What to expect at your first visit</h2>
          <ol className="home-visit-steps">
            <li>
              <h3>Tell us what brought you in</h3>
              <p>
                Share any concerns, discomfort, or questions with your dentist.
              </p>
            </li>
            <li>
              <h3>Have a dental examination</h3>
              <p>
                Your dentist checks your teeth and gums and discusses any
                further assessment you may need.
              </p>
            </li>
            <li>
              <h3>Discuss your options</h3>
              <p>
                Review the suggested care, timing, and estimated costs before
                deciding how to proceed.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section
        data-home-reveal
        className="section container home-dental-tips"
        id="dental-tips"
        aria-labelledby="dental-tips-title"
      >
        <h2 id="dental-tips-title">Dental tips for everyday care</h2>
        <ul className="home-dental-tip-grid">
          {dentalTips.map(([title, text]) => (
            <li key={title}>
              <span className="tooth-icon">
                <Tooth size={22} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <a
          className="text-link"
          href="https://www.nhs.uk/live-well/healthy-teeth-and-gums/take-care-of-your-teeth-and-gums/"
        >
          More oral health tips from the NHS
        </a>
      </section>
      <div id="faq" data-home-reveal>
        <FAQ />
      </div>
      <section
        data-home-reveal
        className="section home-final-cta"
        id="booking"
        aria-labelledby="booking-title"
      >
        <div className="container">
          <h2 id="booking-title">Book an appointment at RM Dental Care</h2>
          <p>
            Choose a convenient time with the clinic or ask about treatment
            costs and visiting specialists.
          </p>
          <BookingTrigger>
            <CalendarDays size={18} aria-hidden="true" /> Book appointment
          </BookingTrigger>
          <ClinicBooking />
        </div>
      </section>
    </>
  );
}
