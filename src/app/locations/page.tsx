import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/common";
import { locations } from "@/data/content";
import { Button } from "@/components/ui/button";
export const metadata: Metadata = {
  title: "Clinic locations",
  alternates: { canonical: "/locations" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Find your clinic"
        title="Good care, closer to you."
        text="A flexible home for multiple branches. Clinic addresses, maps, contact details, and hours will be published once verified."
      />
      <section className="section container">
        <p className="notice">
          Sample branches for demonstration. These are not verified operating
          locations.
        </p>
        <div className="info-grid">
          {locations.map((l) => (
            <div className="info-card" key={l.slug}>
              <span className="eyebrow">SAMPLE LOCATION</span>
              <h3>{l.name}</h3>
              <p>{l.description}</p>
              <Button secondary href={`/locations/${l.slug}`}>
                Explore branch details
              </Button>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
