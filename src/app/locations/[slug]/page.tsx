import { notFound } from "next/navigation";
import { PageHero } from "@/components/common";
import { locations } from "@/data/content";
import { Button } from "@/components/ui/button";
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
        eyebrow="Clinic locations"
        title={l.name}
        text={l.description}
      />
      <section className="section container detail-layout">
        <div className="prose">
          <p className="notice">
            Sample location · not a verified clinic branch.
          </p>
          <h2>Plan your visit</h2>
          <p>
            Verified address, public contact number, accessibility information,
            and business hours have not been supplied.
          </p>
          <h2>Directions & maps</h2>
          <p>
            A map and directions link will be enabled once the clinic provides
            and approves this branch’s actual location.
          </p>
          <h2>Your dental team</h2>
          <p>
            Practising clinicians, professional registrations, and real
            availability are awaiting verification.
          </p>
        </div>
        <aside>
          <h3>Make an enquiry</h3>
          <p>
            Share your preferences. The clinic must directly confirm any
            appointment.
          </p>
          <Button>Request a visit</Button>
        </aside>
      </section>
    </>
  );
}
