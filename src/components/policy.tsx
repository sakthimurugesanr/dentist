import { PageHero } from "./common";
export function Policy({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: [string, string][];
}) {
  return (
    <>
      <PageHero eyebrow="Patient information" title={title} text={intro} />
      <section className="section container">
        <article className="prose">
          <p className="notice">
            Draft for clinic approval and legal review before launch. No
            automatic legal or regulatory compliance is claimed.
          </p>
          {sections.map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </article>
      </section>
    </>
  );
}
