import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/common";
import { Gallery } from "@/components/interactions";
export const metadata: Metadata = {
  title: "Clinic gallery",
  alternates: { canonical: "/gallery" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="A closer look"
        title="A space for better care."
        text="An illustrative look at the calm, contemporary dental experience envisioned for Smilecraft."
      />
      <section className="section container">
        <Gallery />
      </section>
      <CTA />
    </>
  );
}
