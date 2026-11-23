import type { Metadata } from "next";
import { PageHero, Pricing, FAQ, CTA } from "@/components/common";
export const metadata: Metadata = {
  title: "Treatment pricing",
  alternates: { canonical: "/pricing" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Clear conversations"
        title="Thoughtful care. Transparent costs."
        text="Every smile is different. We believe in helping you understand your options and the expected cost before you decide."
      />
      <section className="section container pricing-preview">
        <div>
          <h2>
            A plan that’s
            <br />
            personal to you.
          </h2>
          <p>
            Clinic-approved starting prices have not been supplied. After an
            examination, ask for a written estimate covering materials,
            treatment stages, and any follow-up fees.
          </p>
          <p>Prices, when configured, are shown in Indian rupees (INR).</p>
        </div>
        <Pricing />
      </section>
      <FAQ />
      <CTA />
    </>
  );
}
