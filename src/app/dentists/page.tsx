import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/common";
import { Explorer } from "@/components/interactions";
import { getExplorer } from "@/data/explorer";
export const metadata: Metadata = {
  title: "Our dental team",
  alternates: { canonical: "/dentists" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our dental team"
        title="Dental team and clinician roles"
        text="Explore the types of care each role provides. Contact the clinic to confirm which clinicians are available for your visit."
      />
      <section className="section container">
        <p className="notice">
          The profiles describe sample roles. Portraits are illustrative.
        </p>
        <Explorer kind="dentists" {...getExplorer("dentists")} />
      </section>
      <CTA />
    </>
  );
}
