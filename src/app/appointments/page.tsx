import type { Metadata } from "next";
import { PageHero } from "@/components/common";
import { ClinicBooking } from "@/components/clinic-visit";
import { BookingTrigger } from "@/components/booking";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: "Request an appointment",
  alternates: { canonical: "/appointments" },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="APPOINTMENTS"
        title="Book a visit"
        text="Call or message the clinic to agree on a date and time."
      />
      <section className="section container">
        <h2>Clinic hours</h2>
        <p>{site.hours}</p>
        <BookingTrigger>Open booking form</BookingTrigger>
        <ClinicBooking />
      </section>
    </>
  );
}
