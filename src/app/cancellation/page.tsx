import { Policy } from "@/components/policy";
export const metadata = {
  title: "Cancellation policy",
  alternates: { canonical: "/cancellation" },
};
export default function Page() {
  return (
    <Policy
      title="When plans change."
      intro="Guidance for changing an enquiry or a confirmed clinic visit."
      sections={[
        [
          "Changing an enquiry",
          "An enquiry is not a confirmed appointment. Once the clinic contacts you, let the team know if your preferences have changed. Do not send sensitive patient information through public channels.",
        ],
        [
          "Cancelling a confirmed visit",
          "Contact the clinic using the verified details supplied in your confirmation. Give as much notice as possible so the team can advise you and arrange another visit when appropriate.",
        ],
        [
          "Fees, deposits, and refunds",
          "No cancellation fee, deposit requirement, notice period, or refund entitlement has been configured here. Ask the clinic for its approved policy before paying or confirming a visit.",
        ],
        [
          "Clinic approval required",
          "The clinic must publish its actual cancellation terms and contact method before accepting confirmed bookings or payments.",
        ],
      ]}
    />
  );
}
