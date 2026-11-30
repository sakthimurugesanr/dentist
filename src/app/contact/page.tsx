import type { Metadata } from "next";
import { PageHero } from "@/components/common";
import { ClinicBooking, ClinicVisit } from "@/components/clinic-visit";
import { ContactForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Contact us",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="Contact RM Dental Care"
        text="Call or WhatsApp to request a visit, confirm specialist availability, or ask about treatment pricing."
      />
      <section className="section container">
        <ClinicBooking />
        <ClinicVisit />
      </section>
      {process.env.ENQUIRY_WEBHOOK_URL && (
        <section className="section container">
          <ContactForm />
        </section>
      )}
    </>
  );
}
