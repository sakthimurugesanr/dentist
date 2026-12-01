import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { dentists } from "@/data/content";

export function TeamPreview() {
  return (
    <section
      className="section container home-team"
      aria-labelledby="team-title"
      data-reveal
    >
      <div>
        <span className="eyebrow">Dental team</span>
        <h2 id="team-title">Clinician roles</h2>
        <p>
          Ask the clinic which clinicians are available for your treatment. The
          role profiles describe the types of care each clinician may provide.
        </p>
        <Link className="text-link" href="/dentists">
          Explore the dental team <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <ul className="home-team-list">
        {dentists.map((dentist) => (
          <li key={dentist.slug}>
            <Link href={`/dentists/${dentist.slug}`}>
              <span>{dentist.name}</span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
