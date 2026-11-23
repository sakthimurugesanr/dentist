import { PageHero } from "@/components/common";
export const metadata = {
  title: "Accessibility",
  alternates: { canonical: "/accessibility" },
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Access for everyone"
        title="A more welcoming experience."
        text="We aim to make this website clear, usable, and comfortable for different needs."
      />
      <section className="section container prose">
        <h2>Using this website</h2>
        <p>
          A skip link, visible keyboard focus, semantic headings, labelled
          fields, native form controls, and reduced-motion support are included.
          Choose light, dark, or system appearance using the header theme
          control.
        </p>
        <h2>Images and interaction</h2>
        <p>
          Images include descriptive alternative text. Gallery controls can be
          operated with a keyboard; use Escape to close and the arrow keys to
          browse. Form feedback explains validation and delivery problems.
        </p>
        <h2>Getting support</h2>
        <p>
          Physical clinic access, step-free routes, accessible facilities, and a
          verified contact method are awaiting confirmation. Ask the clinic
          about your individual access needs before visiting.
        </p>
        <h2>Ongoing review</h2>
        <p>
          This is an implementation statement, not an accessibility
          certification. Independent assistive-technology testing and clinic
          approval are still required.
        </p>
      </section>
    </>
  );
}
