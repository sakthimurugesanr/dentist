import Link from "next/link";
import Image from "next/image";
import { dentists, photo } from "@/data/content";
import { SectionTitle } from "../common";
import { Button } from "../ui/button";
export function TeamPreview() {
  return (
    <section className="section soft-section">
      <div className="container">
        <SectionTitle
          eyebrow="THE PEOPLE BEHIND THE CARE"
          title="Thoughtful people. Shared purpose."
          text="An introduction to the roles in a dental team. Verified clinician profiles will follow."
        />
        <div className="article-grid">
          {dentists.map((d) => (
            <div key={d.slug} className="team-card">
              <Link href={`/dentists/${d.slug}`}>
                <div className="article-image">
                  <Image
                    src={photo(d.image, 700)}
                    fill
                    sizes="(max-width:760px) 100vw,33vw"
                    alt="Illustrative stock portrait, not an actual Smilecraft clinician"
                  />
                </div>
                <span className="eyebrow">{d.role}</span>
                <h3>{d.name}</h3>
              </Link>
              <p className="demo-label">
                Sample role · qualifications and registration awaiting
                verification
              </p>
              <div className="team-links">
                <Link href={`/dentists/${d.slug}`} className="text-link">
                  View sample profile ↗
                </Link>
                <Link href="/appointments" className="text-link">
                  Request a visit ↗
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="section-bottom">
          <p className="demo-label">
            All portraits are illustrative stock photographs.
          </p>
          <Button secondary href="/dentists">
            Explore our dental team
          </Button>
        </div>
      </div>
    </section>
  );
}
