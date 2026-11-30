import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/common";
import { Gallery } from "@/components/gallery";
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
        text="See the treatment room and look for our sign when you visit Anupparpalayam Pudur."
      />
      <section className="section container">
        <Gallery />
      </section>
      <CTA />
    </>
  );
}
