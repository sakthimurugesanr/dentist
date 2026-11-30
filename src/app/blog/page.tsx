import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/common";
import { Explorer } from "@/components/interactions";
import { getExplorer } from "@/data/explorer";
export const metadata: Metadata = {
  title: "The smile journal",
  alternates: { canonical: "/blog" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="The smile journal"
        title="A little knowledge goes a long way."
        text="Understand your oral health, explore treatment options, and discover simple habits for your everyday routine."
      />
      <section className="section container">
        <p className="notice">
          Educational drafts awaiting clinical review. These articles provide
          general information, not an individual diagnosis or treatment
          recommendation.
        </p>
        <Explorer kind="blog" {...getExplorer("blog")} />
      </section>
      <CTA />
    </>
  );
}
