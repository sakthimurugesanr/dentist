import type { Metadata } from "next";
import { PageHero } from "@/components/common";
import { ClinicVisit } from "@/components/clinic-visit";

export const metadata: Metadata = {
  title: "Clinic location",
  alternates: { canonical: "/locations" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="CLINIC LOCATION" title="Find us in Tiruppur" />
      <section className="section container">
        <ClinicVisit />
      </section>
    </>
  );
}
