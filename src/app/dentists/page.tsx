import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/common";
import { Explorer } from "@/components/interactions";
export const metadata: Metadata = {
  title: "Our dental team",
  alternates: { canonical: "/dentists" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our dental team"
        title="People who put your smile first."
        text="Meet the roles in a multidisciplinary dental team. Actual clinicians, qualifications, experience, and registrations will be published after verification."
      />
      <section className="section container">
        <p className="notice">
          Demonstration directory. Stock portraits illustrate sample roles and
          are not representations of real Smilecraft professionals.
        </p>
        <Explorer kind="dentists" />
      </section>
      <CTA />
    </>
  );
}
