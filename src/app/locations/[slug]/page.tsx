import { notFound } from "next/navigation";
import { PageHero } from "@/components/common";
import { locations } from "@/data/content";
import { ClinicBooking, ClinicVisit } from "@/components/clinic-visit";
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: locations.find((l) => l.slug === slug)?.name || "Clinic location",
    alternates: { canonical: `/locations/${slug}` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const l = locations.find((l) => l.slug === slug);
  if (!l) notFound();
  return (
    <>
      <PageHero
        eyebrow="CLINIC LOCATION"
        parent={{ label: "Locations", href: "/locations" }}
        title={l.name}
      />
      <section className="section container">
        <ClinicVisit />
        <ClinicBooking />
      </section>
    </>
  );
}
