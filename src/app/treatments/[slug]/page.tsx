import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { treatments, faqs } from "@/data/content";
import { treatmentGuides } from "@/data/treatment-guides";
import { PageHero, CTA } from "@/components/common";
import { Button } from "@/components/ui/button";
export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = treatments.find((t) => t.slug === slug);
  return {
    title: t?.title || "Treatment",
    description: t?.description,
    alternates: { canonical: `/treatments/${slug}` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = treatments.find((t) => t.slug === slug);
  if (!t) notFound();
  const guide = treatmentGuides[slug];
  return (
    <>
      <PageHero eyebrow={t.category} title={t.title} text={t.description} />
      <section className="section container detail-layout">
        <article className="prose">
          <p className="notice">
            Patient education draft · clinical review pending. This information
            is general and cannot replace an examination or individual advice.
          </p>
          {guide ? (
            <>
              <h2>What the treatment involves</h2>
              <p>{guide.overview}</p>
              <h2>What you might notice</h2>
              <ul>
                {guide.signs.map((sign) => (
                  <li key={sign}>{sign}</li>
                ))}
              </ul>
              <p>
                A dental examination can identify the cause and help you decide
                which treatment, if any, is appropriate.
              </p>
            </>
          ) : (
            <>
              <h2>Understanding your options</h2>
              <p>
                {t.title} begins with a discussion about your concerns and an
                examination. Your clinician may recommend further assessment
                before deciding whether treatment is appropriate.
              </p>
              <h2>Who may benefit?</h2>
              <p>
                A qualified dental professional can assess whether this option
                suits your concerns. Suitability depends on the condition of
                your teeth and gums, your general health, and your preferences.
              </p>
              <h2>Common reasons to seek advice</h2>
              <p>
                A change in your teeth, gums, bite, or smile can be a reason to
                arrange a consultation. Pain, swelling, or a damaged tooth
                should be assessed rather than relying on an online description.
              </p>
            </>
          )}
          <h2>What to expect</h2>
          <ol>
            <li>
              Discuss your goals and relevant health information privately with
              the dentist.
            </li>
            <li>
              Have an examination and any clinically necessary investigations.
            </li>
            <li>
              Review suitable options, alternatives, limitations, and a written
              cost estimate.
            </li>
            <li>Agree an individual plan before treatment begins.</li>
            <li>
              Receive aftercare guidance and arrange follow-up when needed.
            </li>
          </ol>
          <h2>Benefits and limitations</h2>
          <ul>
            {t.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p>
            No procedure guarantees a particular appearance, lifespan, or
            outcome. Ongoing care and maintenance may be needed.
          </p>
          <h2>Potential risks</h2>
          <p>{t.risks}</p>
          <h2>Recovery and follow-up</h2>
          <p>{t.recovery}</p>
          <h2>Questions before your visit</h2>
          {faqs.slice(4).map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <h2>Related care</h2>
          <ul>
            {treatments
              .filter((x) => x.category === t.category && x.slug !== t.slug)
              .map((x) => (
                <li key={x.slug}>
                  <Link href={`/treatments/${x.slug}`}>{x.title}</Link>
                </li>
              ))}
          </ul>
          <h2>Patient education sources</h2>
          <ul>
            {(
              guide?.sources ?? [
                [
                  "NHS dental treatments",
                  "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/",
                ],
              ]
            ).map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </article>
        <aside>
          <span className="eyebrow">LET’S TALK ABOUT YOUR SMILE</span>
          <h3>It starts with a conversation.</h3>
          <p>
            Share your preferences and take the first step towards an individual
            care plan.
          </p>
          <Button>Request a consultation</Button>
          <p className="demo-label" style={{ marginTop: 18 }}>
            Appointment requests require direct clinic confirmation.
          </p>
        </aside>
      </section>
      <CTA />
    </>
  );
}
