import Link from "next/link";
import { ChevronRight } from "lucide-react";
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
  parent,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  parent?: { label: string; href: string };
  compact?: boolean;
}) {
  const ancestors = [{ label: "Home", href: "/" }, ...(parent ? [parent] : [])];

  return (
    <section
      className={compact ? "page-hero page-hero-compact" : "page-hero"}
      data-enter
    >
      <div className="container">
        <nav aria-label="Breadcrumb" className="clinic-breadcrumb">
          <ol>
            {ancestors.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
                <ChevronRight size={13} aria-hidden="true" />
              </li>
            ))}
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <span className="eyebrow page-hero-category">{eyebrow}</span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <section className="section container faq-layout">
      <div>
        <span className="eyebrow">Before you visit</span>
        <h2>Frequently asked questions</h2>
        <Link href="/contact" className="text-link">
          Ask the clinic another question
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
        <div>
          <span className="eyebrow">Appointments</span>
          <h2>Book your next dental visit</h2>
          <p>
            Share your preferences and the clinic will contact you to confirm.
          </p>
        </div>
        <Button>Book appointment</Button>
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
