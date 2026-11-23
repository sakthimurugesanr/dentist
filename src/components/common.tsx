import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  ScanLine,
  HeartHandshake,
} from "lucide-react";
import { Tooth } from "./ui/tooth";
import { Button } from "./ui/button";
import { faqs, treatments, pricing } from "@/data/content";
export function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-title">
      <div>
        <span className="eyebrow">
          <span />
          {eyebrow}
        </span>
        <h2>{title}</h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}
export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          {eyebrow}
        </div>
        <span className="eyebrow">
          <span />
          {eyebrow}
        </span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <Tooth className="hero-watermark" strokeWidth={0.6} />
    </section>
  );
}
export function TreatmentCards({ limit = 12 }: { limit?: number }) {
  return (
    <div className="treatment-grid">
      {treatments.slice(0, limit).map((t) => (
        <Link
          className="treatment-card"
          href={`/treatments/${t.slug}`}
          key={t.slug}
        >
          <div className="card-top">
            <span className="tooth-icon">
              <Tooth size={29} strokeWidth={1.3} />
            </span>
            <span className="card-number">{t.icon}</span>
          </div>
          <h3>{t.title}</h3>
          <p>{t.description}</p>
          <span className="text-link">
            Explore treatment <ArrowUpRight size={17} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function FAQ() {
  return (
    <section className="section container faq-layout">
      <div>
        <span className="eyebrow">
          <span />A little clarity
        </span>
        <h2>
          Your questions,
          <br />
          thoughtfully answered.
        </h2>
        <p>
          Good care starts with feeling informed.
          <br />
          Here are a few things you might be wondering.
        </p>
        <Link href="/contact" className="text-link">
          Have another question? <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <span>+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="container cta-wrap">
      <div className="cta">
        <span className="eyebrow">YOUR NEXT CHAPTER STARTS WITH A SMILE</span>
        <h2>
          Ready for a healthier,
          <br />
          <em>more confident smile?</em>
        </h2>
        <p>
          Let’s take the first step together. Our team is here to help you
          <br className="desktop-only" /> explore your oral healthcare options.
        </p>
        <Button>Request an appointment</Button>
        <span className="cta-note">
          A request is the first step. The clinic will confirm your visit.
        </span>
        <Tooth className="cta-tooth" strokeWidth={0.7} />
      </div>
    </section>
  );
}
export function Values() {
  return (
    <div className="values-grid">
      {[
        [
          ShieldCheck,
          "Care you can feel confident in",
          "Clear explanations, careful planning, and space for your questions.",
        ],
        [
          ScanLine,
          "Modern thinking. Human touch.",
          "Technology supports care that is personal to you.",
        ],
        [
          HeartHandshake,
          "Your comfort comes first",
          "A calm environment and a team that takes time to listen.",
        ],
      ].map(([Icon, title, text]) => {
        const I = Icon as typeof Tooth;
        return (
          <div key={String(title)}>
            <I size={30} strokeWidth={1.3} />
            <h3>{String(title)}</h3>
            <p>{String(text)}</p>
          </div>
        );
      })}
    </div>
  );
}
export function Pricing() {
  return (
    <div className="pricing-table">
      {Object.entries(pricing).map(([name, value]) => (
        <div key={name}>
          <span>{name}</span>
          <span>
            {value === null
              ? "Estimate after consultation"
              : new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR",
                  maximumFractionDigits: 0,
                }).format(value)}
          </span>
        </div>
      ))}
      <p>
        Actual costs depend on examination, diagnosis, materials, and treatment
        complexity. Clinic-approved prices have not yet been supplied.
      </p>
    </div>
  );
}
