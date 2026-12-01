import {
  CalendarDays,
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Star,
} from "lucide-react";
import { ClinicImage } from "@/components/clinic-image";
import Link from "next/link";
import {
  ClinicBooking,
  ClinicMap,
  ClinicVisit,
} from "@/components/clinic-visit";
import { BookingTrigger } from "@/components/booking";
import { ToothComparison } from "@/components/home/tooth-comparison";
import { HeroQuotes } from "@/components/home/hero-quotes";
import { HeroBanner, ReviewRows } from "@/components/home/home-sections";
import { FAQ } from "@/components/common";
import { TeamPreview } from "@/components/home/team-preview";
import { ClinicStructuredData } from "@/components/clinic-structured-data";
import { Tooth } from "@/components/ui/tooth";
import { TreatmentCard } from "@/components/treatment-card";
import { MovingRail } from "@/components/home/service-rail";
import {
  appointmentWindows,
  clinicPhotos,
  reviews,
  site,
  treatmentCatalogue,
} from "@/data/content";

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

const serviceRowSize = Math.ceil(treatmentCatalogue.length / 2);

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="clinic-home">
      <ClinicStructuredData />
      <HeroBanner>
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <MapPin size={16} aria-hidden="true" /> ANUPPARPALAYAM PUDUR,
              TIRUPPUR
            </span>
            <h1 className="sr-only">{site.name}</h1>
            <HeroQuotes />
            <p>
              From routine check-ups to restorative and orthodontic care, visit
              RM Dental Care on Avinashi–Tiruppur Road.
            </p>
            <div className="hero-actions">
              <BookingTrigger>
                <CalendarDays size={17} aria-hidden="true" /> Book appointment
              </BookingTrigger>
              <a className="button secondary" href={site.whatsapp}>
                <MessageCircle size={17} aria-hidden="true" /> WhatsApp the
                clinic
              </a>
            </div>
            <a className="hero-rating" href="#reviews">
              <Star size={16} fill="currentColor" aria-hidden="true" />
              <strong>{site.rating} / 5</strong>
              <span>Google reviews</span>
            </a>
          </div>
        </div>
      </HeroBanner>

      <section
        className="section container home-services"
        id="treatments"
        data-reveal
        aria-labelledby="treatments-title"
      >
        <div className="section-heading-row">
          <div>
            <span className="eyebrow">Treatments</span>
            <h2 id="treatments-title">Dental care for every stage</h2>
            <p>
              Select a service to read its guide or contact the clinic to
              confirm availability.
            </p>
          </div>
          <Link className="button secondary" href="/treatments">
            Search treatments <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <MovingRail label="treatment scroll" desktopOnly>
          {[
            treatmentCatalogue.slice(0, serviceRowSize),
            treatmentCatalogue.slice(serviceRowSize),
          ].map((row, index) => (
            <div className="moving-rail-viewport" key={row[0].slug}>
              <div
                className="moving-rail-track"
                data-reverse={index === 0 || undefined}
              >
                {[false, true].map((copy) => (
                  <ul
                    key={String(copy)}
                    className="home-service-list moving-rail-group"
                    data-rail-copy={copy || undefined}
                    aria-hidden={copy || undefined}
                  >
                    {row.map((treatment) => (
                      <li key={treatment.slug}>
                        <TreatmentCard
                          {...treatment}
                          tabIndex={copy ? -1 : undefined}
                          imageSizes="(max-width: 760px) 85vw, 250px"
                        />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </MovingRail>
      </section>

      <section
        className="clinic-welcome"
        data-reveal
        id="welcome"
        aria-labelledby="clinic-welcome-title"
      >
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">About the clinic</span>
            <h2 id="clinic-welcome-title">
              A dental clinic in Anupparpalayam Pudur
            </h2>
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
                View clinic photos <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="clinic-welcome-photo">
            <ClinicImage
              src={clinicPhotos.room.src}
              alt={clinicPhotos.room.alt}
              fill
              sizes="(max-width: 760px) 100vw, (max-width: 1200px) 46vw, 550px"
            />
          </figure>
        </div>
      </section>

      <TeamPreview />

      <section
        className="section home-care"
        aria-labelledby="first-visit-title"
        data-reveal
      >
        <div className="container home-care-grid">
          <div className="home-care-photo">
            <ClinicImage
              src="/clinic/banner/dental-examination.webp"
              alt="Dental examination with a patient in the dental chair"
              fill
              sizes="(max-width: 760px) 100vw, 45vw"
            />
          </div>
          <div>
            <span className="eyebrow">Your first visit</span>
            <h2 id="first-visit-title">A clear plan for your dental care</h2>
            <ol className="home-visit-steps">
              <li>
                <h3>Tell us what brought you in</h3>
                <p>
                  Share any discomfort, concerns, or questions with your
                  dentist.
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
                  Review suggested care, timing, and estimated costs before
                  deciding how to proceed.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section
        className="section soft-section"
        id="reviews"
        data-reveal
        aria-labelledby="reviews-title"
      >
        <div className="container">
          <span className="eyebrow">Patient reviews</span>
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
        className="section container clinic-quote"
        aria-labelledby="clinic-quote-title"
        data-reveal
      >
        <div className="clinic-quote-photo">
          <ClinicImage
            src="/clinic/doctor-writing-clipboard-while-patient-lying-dental-bed.jpg"
            alt="Doctor writing on clipboard while patient lies in dental bed"
            sizes="(max-width: 760px) 90vw, 46vw"
            fill
          />
        </div>
        <div>
          <h2 id="clinic-quote-title">A patient’s experience</h2>
          <figure>
            <blockquote>{reviews[0].quote}</blockquote>
            <figcaption>{reviews[0].name} · Google review</figcaption>
          </figure>
        </div>
      </section>

      <section
        className="section container clinic-results"
        aria-labelledby="clinic-results-title"
        data-reveal
      >
        <div>
          <h2 id="clinic-results-title">Before and after</h2>
          <p>
            Drag the slider to compare two example tooth shades on an
            illustration.
          </p>
          <Link className="button secondary" href="/gallery">
            View clinic photos
          </Link>
        </div>
        <ToothComparison />
      </section>

      <section
        className="section container home-dental-tips"
        id="dental-tips"
        data-reveal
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
      <div id="faq" data-reveal>
        <FAQ />
      </div>
      <div className="clinic-quick-info">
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
        className="section container clinic-visit-grid home-visit"
        id="visit"
        data-reveal
      >
        <ClinicVisit />
        <ClinicMap />
      </section>
      <section
        className="section home-final-cta"
        id="booking"
        aria-labelledby="booking-title"
      >
        <div className="container">
          <span className="eyebrow">Appointments</span>
          <h2 id="booking-title">Book an appointment at RM Dental Care</h2>
          <p>
            Share your preferred date and time. The clinic will contact you to
            confirm your visit.
          </p>
          <BookingTrigger>
            <CalendarDays size={18} aria-hidden="true" /> Book appointment
          </BookingTrigger>
          <ClinicBooking />
        </div>
      </section>
    </div>
  );
}
