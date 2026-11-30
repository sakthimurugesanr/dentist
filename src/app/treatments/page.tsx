import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/common";
import { Explorer } from "@/components/interactions";
import { getExplorer } from "@/data/explorer";
export const metadata: Metadata = {
  title: "Dental treatments",
  alternates: { canonical: "/treatments" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our treatments"
        title="Dental services by specialty"
        text="Choose a category to explore care options. Contact the clinic about services marked “Confirm availability.”"
      />
      <section className="section container">
        <Explorer kind="treatments" {...getExplorer("treatments")} />
        <p className="notice">
          For visiting specialists, wisdom tooth removal, or treatment pricing,
          call or WhatsApp the clinic to confirm.
        </p>
      </section>
      <CTA />
    </>
  );
}
