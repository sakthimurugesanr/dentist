import { Policy } from "@/components/policy";
export const metadata = {
  title: "Terms of use",
  alternates: { canonical: "/terms" },
};
export default function Page() {
  return (
    <Policy
      title="Clear expectations."
      intro="Terms for using this website and its appointment enquiry service."
      sections={[
        [
          "General information",
          "Content is for general education and requires clinical review before publication as clinic advice. It does not establish a dentist-patient relationship or replace an individual assessment.",
        ],
        [
          "Appointment enquiries",
          "Submitting a form expresses your preferences. It does not reserve a time, guarantee availability, or confirm an appointment. The clinic must directly agree the visit with you.",
        ],
        [
          "Fees and treatment decisions",
          "Published prices, if supplied, are indicative. Examination, diagnosis, materials, and treatment complexity affect the final estimate. Treatment requires a separate clinical assessment and informed consent.",
        ],
        [
          "Demonstration content",
          "Sample roles, branch entries, illustrative stock photographs, and review placeholders are clearly labelled. They do not claim verified staff credentials, facilities, or patient outcomes.",
        ],
        [
          "Clinic details and legal review",
          "The operating clinic entity, contact information, applicable dispute process, and final terms must be supplied and reviewed by the clinic before launch.",
        ],
      ]}
    />
  );
}
