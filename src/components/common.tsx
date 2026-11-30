import Link from "next/link";
import { Tooth } from "./ui/tooth";
import { Button } from "./ui/button";
import { faqs, pricing } from "@/data/content";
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
      <span className="eyebrow">
        <span />
        {eyebrow}
      </span>
      <h2>{title}</h2>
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
  text?: string;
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
        {text && <p>{text}</p>}
      </div>
      <Tooth className="hero-watermark" strokeWidth={0.6} />
    </section>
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
        <Link href="/#booking" className="text-link">
          Have another question?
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
