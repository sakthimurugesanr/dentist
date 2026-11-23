import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/common";
import { ContactForm } from "@/components/forms";
import { site } from "@/data/content";
export const metadata: Metadata = {
  title: "Contact us",
  alternates: { canonical: "/contact" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Let’s connect"
        title="We’re here to listen."
        text="A question about your care? Wondering where to start? Send an enquiry and take the next step with confidence."
      />
      <section className="section container form-layout">
        <ContactForm />
        <aside className="form-side">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>
            A conversation
            <br />
            can change your day.
          </h2>
          {site.phone ? (
            <a className="text-link" href={`tel:${site.phone}`}>
              {site.phone}
            </a>
          ) : (
            <p>Verified clinic phone number pending.</p>
          )}
          {site.email ? (
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          ) : (
            <p>Verified clinic email address pending.</p>
          )}
          <p>{site.hours}</p>
          <Link className="text-link" href="/locations">
            Explore clinic locations ↗
          </Link>
          <div className="notice" style={{ marginTop: 25 }}>
            Online delivery is{" "}
            {process.env.ENQUIRY_WEBHOOK_URL
              ? "configured"
              : "not yet connected"}
            . Never use this form for an urgent concern.
          </div>
          <h3>Urgent dental concerns</h3>
          <p>
            Seek prompt professional care for severe pain or swelling. If you
            have difficulty breathing or swallowing, seek emergency medical help
            immediately. Emergency dental coverage is not configured here.
          </p>
          <p className="demo-label">
            WhatsApp, directions, and maps will be enabled when verified contact
            and location details are supplied.
          </p>
        </aside>
      </section>
    </>
  );
}
