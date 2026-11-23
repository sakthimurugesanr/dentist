import { Policy } from "@/components/policy";
export const metadata = {
  title: "Privacy notice",
  alternates: { canonical: "/privacy" },
};
export default function Page() {
  return (
    <Policy
      title="Your privacy matters."
      intro="How this demonstration website handles information, and what the clinic must define before launch."
      sections={[
        [
          "Information you choose to share",
          "Enquiry forms collect your name, mobile number, email, contact preferences, and optional message with your consent. Do not include medical history or sensitive information.",
        ],
        [
          "Purpose and delivery",
          "When a secure delivery service is configured, information is sent to that service to support a response to your enquiry. Without this configuration, submissions are rejected and are not delivered or stored as appointments.",
        ],
        [
          "Storage and service providers",
          "This application does not store patient enquiries in a local database. A configured webhook recipient may store them. The clinic must identify that recipient, hosting providers, processing locations, safeguards, and a retention period before use.",
        ],
        [
          "Preferences and third-party images",
          "Your theme preference is saved in browser local storage. Illustrative images are served through the site’s image optimisation service from Unsplash. No analytics or advertising scripts are included by default.",
        ],
        [
          "Your requests",
          "The clinic must provide a verified privacy contact and procedures to handle access, correction, erasure, consent withdrawal, and complaints, as applicable. The responsible clinic entity and contact information are awaiting configuration.",
        ],
        [
          "Before collecting patient data",
          "The clinic must approve this notice, define retention and deletion, review service-provider contracts, secure its infrastructure, and obtain appropriate advice on applicable Indian privacy and healthcare requirements.",
        ],
      ]}
    />
  );
}
