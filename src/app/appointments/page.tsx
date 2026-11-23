import type { Metadata } from "next";
import { PageHero } from "@/components/common";
import { AppointmentForm } from "@/components/forms";
export const metadata: Metadata = {
  title: "Request an appointment",
  alternates: { canonical: "/appointments" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Your next step"
        title="A good place to start."
        text="Share a little about your preferences. A thoughtful dental experience starts with a conversation."
      />
      <section className="section container form-layout">
        <AppointmentForm />
        <aside className="form-side">
          <span className="eyebrow">YOUR SMILE, AT YOUR PACE</span>
          <h2>
            Let’s make your
            <br />
            first visit feel easy.
          </h2>
          <p>
            This is an enquiry service. Your preferred branch, professional,
            date, and time must be agreed directly with the clinic.
          </p>
          <ul>
            <li>01 &nbsp; Choose the care you’re interested in</li>
            <li>02 &nbsp; Tell us how to reach you</li>
            <li>03 &nbsp; The clinic contacts you to agree a visit</li>
          </ul>
          <div className="notice">
            Online delivery is{" "}
            {process.env.ENQUIRY_WEBHOOK_URL
              ? "configured"
              : "not yet connected"}
            .{" "}
            {process.env.ENQUIRY_WEBHOOK_URL
              ? "A submitted enquiry is not a confirmed booking."
              : "No submission can be delivered until the clinic connects its enquiry service."}
          </div>
          <p>
            Please avoid sharing medical history or sensitive information in
            this form.
          </p>
        </aside>
      </section>
    </>
  );
}
