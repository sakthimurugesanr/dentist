import { ClinicImage } from "@/components/clinic-image";
import { notFound } from "next/navigation";
import { dentists, photo } from "@/data/content";
import { PageHero } from "@/components/common";
import { Button } from "@/components/ui/button";
export function generateStaticParams() {
  return dentists.map((d) => ({ slug: d.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: dentists.find((d) => d.slug === slug)?.name || "Dental team",
    alternates: { canonical: `/dentists/${slug}` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = dentists.find((d) => d.slug === slug);
  if (!d) notFound();
  return (
    <>
      <PageHero
        eyebrow="Our dental team"
        parent={{ label: "Dental team", href: "/dentists" }}
        title={d.name}
        text={d.bio}
      />
      <section className="section container profile-grid">
        <div>
          <div className="profile-image">
            <ClinicImage
              src={photo(d.image, 800)}
              fill
              sizes="(max-width:700px) 100vw,340px"
              alt="Illustrative stock portrait, not a RM Dental Care clinician"
            />
          </div>
          <p className="demo-label">
            Illustrative stock portrait · sample role
          </p>
        </div>
        <div className="prose">
          <span className="eyebrow">{d.role}</span>
          <h2>A thoughtful approach to your care.</h2>
          <p>
            {d.bio} Your professional should take time to understand your
            concerns, explain suitable options, and answer your questions.
          </p>
          <p className="notice">
            This is a sample role profile. No clinical credentials, experience,
            registration, or actual availability are claimed.
          </p>
          <dl className="summary-list">
            {[
              "Clinician name",
              "Qualifications",
              "Years of experience",
              "Professional registration",
              "Practising branches",
              "Availability",
            ].map((l) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>Awaiting clinic verification</dd>
              </div>
            ))}
          </dl>
          <Button>Enquire about a visit</Button>
        </div>
      </section>
    </>
  );
}
