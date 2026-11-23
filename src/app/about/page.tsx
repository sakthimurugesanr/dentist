import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionTitle, Values, CTA } from "@/components/common";
import { photo } from "@/data/content";
import { Button } from "@/components/ui/button";
export const metadata: Metadata = {
  title: "Our story",
  alternates: { canonical: "/about" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Dentistry with a little more heart."
        text="Smilecraft is built around a simple idea: understanding your care should feel as natural as talking about your smile."
      />
      <section className="section container about-grid">
        <div className="about-image">
          <Image
            fill
            sizes="(max-width:760px) 100vw,50vw"
            src={photo("photo-1629909613654-28e377c37b09")}
            alt="Illustrative contemporary dental clinic interior"
          />
        </div>
        <div>
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <h2>
            Good care begins
            <br />
            with listening.
          </h2>
          <p>
            Our vision is a dental experience with more understanding, more
            comfort, and a clear sense of what comes next. Our mission is to
            make oral health conversations approachable and personal.
          </p>
          <p>
            We want patients to feel able to ask questions, discuss
            alternatives, and take time with decisions. That is the
            patient-first philosophy behind Smilecraft.
          </p>
          <p className="demo-label">
            Brand concept. Founding history, facilities, and clinical protocols
            await verification.
          </p>
          <Button secondary href="/dentists">
            Explore the team
          </Button>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR COMMITMENT"
            title="A considered approach to every visit."
          />
          <Values />
        </div>
      </section>
      <section className="section container">
        <SectionTitle
          eyebrow="THE DETAILS THAT MATTER"
          title="Designed around your confidence."
        />
        <div className="info-grid">
          {[
            [
              "Hygiene & infection prevention",
              "The clinic should publish its verified sterilisation, cleaning, protective equipment, and infection prevention protocols here.",
            ],
            [
              "Equipment & technology",
              "A verified equipment inventory and explanation of how it supports patient care will be added before launch.",
            ],
            [
              "A calm environment",
              "Illustrative imagery conveys the intended experience. Actual facility and accessibility details are awaiting verification.",
            ],
            [
              "Our story, honestly told",
              "Founding dates, professional experience, locations, and certifications will be added only when supplied and verified.",
            ],
          ].map(([t, p]) => (
            <div className="info-card" key={t}>
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
        <div className="stats">
          {[
            ["—", "Clinical experience · awaiting verification"],
            ["—", "Specialists · awaiting verification"],
            ["12", "Treatment information guides"],
            ["—", "Operating branches · awaiting verification"],
          ].map(([v, l]) => (
            <div key={l}>
              <strong>{v}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
