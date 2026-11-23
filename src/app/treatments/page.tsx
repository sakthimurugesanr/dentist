import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/common";
import { Explorer } from "@/components/interactions";
export const metadata: Metadata = {
  title: "Dental treatments",
  alternates: { canonical: "/treatments" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our treatments"
        title="Care for every chapter of your smile."
        text="Explore preventive, restorative, cosmetic, and orthodontic care. Your dentist can help you understand which options are right for you."
      />
      <section className="section container">
        <Explorer kind="treatments" />
      </section>
      <CTA />
    </>
  );
}
