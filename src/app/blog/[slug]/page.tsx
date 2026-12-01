import { ClinicImage } from "@/components/clinic-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, photo } from "@/data/content";
import { editorial } from "@/data/editorial";
import { PageHero, CTA } from "@/components/common";
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: articles.find((a) => a.slug === slug)?.title || "Smile journal",
    alternates: { canonical: `/blog/${slug}` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  const e = editorial[slug];
  return (
    <>
      <PageHero
        eyebrow={a.category}
        parent={{ label: "Dental journal", href: "/blog" }}
        title={a.title}
        text={`${a.topic} · 4 minute read · Educational draft`}
      />
      <section className="section container">
        <article className="prose">
          <div className="wide-image">
            <ClinicImage
              fill
              sizes="(max-width:800px) 100vw,780px"
              src={photo(a.image)}
              alt="Illustrative dental education photograph"
            />
          </div>
          <p className="notice">
            Clinical review pending. General education only. A qualified dental
            professional must review this article before publication as clinic
            advice. No clinical review date is claimed.
          </p>
          <p>{e.intro}</p>
          {e.sections.map(([title, text]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <h2>Your next step</h2>
          <p>
            If you have a concern, arrange a professional assessment. Online
            information cannot diagnose the cause of pain or tell you which
            treatment is right for you.
          </p>
          <p>
            Educational reference:{" "}
            <a href={e.source} target="_blank" rel="noreferrer">
              NHS patient information
            </a>
            . Local services, eligibility, and fees vary.
          </p>
          <h2>Keep exploring</h2>
          <ul>
            {articles
              .filter((x) => x.slug !== a.slug && x.category === a.category)
              .map((x) => (
                <li key={x.slug}>
                  <Link href={`/blog/${x.slug}`}>{x.title}</Link>
                </li>
              ))}
          </ul>
        </article>
      </section>
      <CTA />
    </>
  );
}
