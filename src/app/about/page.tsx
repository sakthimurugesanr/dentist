import { ClinicImage } from "@/components/clinic-image";
import { PageHero, CTA } from "@/components/common";
import { ClinicVisit } from "@/components/clinic-visit";
import { clinicPhotos } from "@/data/content";

export const metadata = {
  title: "About the clinic",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT THE CLINIC"
        title="RM Dental Care in Tiruppur"
        text="Our women-owned clinic provides general consultations, preventive and restorative dentistry, and orthodontic care."
      />
      <section className="section container about-grid">
        <div className="about-image">
          <ClinicImage
            src={clinicPhotos.room.src}
            alt={clinicPhotos.room.alt}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
        </div>
        <ClinicVisit />
      </section>
      <CTA />
    </>
  );
}
