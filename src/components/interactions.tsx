"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { treatments, dentists, articles, photo } from "@/data/content";
export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
export function ReviewCarousel() {
  const [index, setIndex] = useState(0);
  const reviews = [
    "“A place for a verified patient to describe their own experience, in their own words.”",
    "“A place for an honest account of communication, comfort, and care.”",
    "“A place for feedback shared with permission and an identifiable source.”",
  ];
  return (
    <div className="review-card">
      <Quote size={34} strokeWidth={1} />
      <span className="demo-label">
        DEMO PLACEHOLDER · NOT A PATIENT REVIEW
      </span>
      <blockquote>{reviews[index]}</blockquote>
      <div className="review-bottom">
        <span>
          Verified reviews coming soon
          <small>No ratings or outcomes are claimed.</small>
        </span>
        <div>
          <button
            className="icon-button"
            aria-label="Previous review placeholder"
            onClick={() => setIndex((index + 2) % 3)}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            className="icon-button"
            aria-label="Next review placeholder"
            onClick={() => setIndex((index + 1) % 3)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
export function Explorer({
  kind,
}: {
  kind: "treatments" | "dentists" | "blog";
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const data =
    kind === "treatments"
      ? treatments.map((t) => ({
          ...t,
          image: "",
          label: t.category,
          text: t.description,
        }))
      : kind === "dentists"
        ? dentists.map((d) => ({
            ...d,
            title: d.name,
            label: d.role,
            text: d.bio,
          }))
        : articles.map((a) => ({ ...a, label: a.category, text: a.topic }));
  const categories = ["All", ...new Set(data.map((t) => t.label))];
  const result = data.filter(
    (t) =>
      (category === "All" || t.label === category) &&
      `${t.title} ${t.text}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="explorer-controls">
        <div className="filters" role="group" aria-label="Categories">
          {categories.map((c) => (
            <button
              aria-pressed={c === category}
              className={c === category ? "selected" : ""}
              onClick={() => {
                setCategory(c);
                setPage(1);
              }}
              key={c}
            >
              {c}
            </button>
          ))}
        </div>
        <label>
          <span className="sr-only">Search {kind}</span>
          <input
            type="search"
            placeholder={`Search ${kind}…`}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </label>
      </div>
      <div className="treatment-grid">
        {result.slice((page - 1) * 6, page * 6).map((t) => (
          <Link
            key={t.slug}
            className="treatment-card"
            href={`/${kind}/${t.slug}`}
          >
            {t.image && (
              <div className="listing-image">
                <Image
                  src={photo(t.image, 700)}
                  fill
                  sizes="(max-width:700px) 100vw,33vw"
                  alt="Illustrative stock photography; not actual clinic staff"
                />
              </div>
            )}
            <span className="eyebrow">{t.label}</span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            {kind === "dentists" && (
              <p className="demo-label">
                Sample role · credentials awaiting verification
              </p>
            )}
            <span className="text-link">
              {kind === "blog" ? "Read article" : "Explore details"} ↗
            </span>
          </Link>
        ))}
      </div>
      {!result.length && (
        <p className="empty-state">
          No results. Try another search or category.
        </p>
      )}
      {result.length > 6 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span>
            Page {page} of {Math.ceil(result.length / 6)}
          </span>
          <button
            disabled={page * 6 >= result.length}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
const gallery = [
  {
    id: "photo-1629909613654-28e377c37b09",
    category: "Clinic interior",
    caption: "A bright, welcoming space",
  },
  {
    id: "photo-1606811971618-4486d14f3f99",
    category: "Treatment rooms",
    caption: "Care in a calming setting",
  },
  {
    id: "photo-1609840114035-3c981b782dfe",
    category: "Equipment",
    caption: "A closer look at dental care",
  },
  {
    id: "photo-1622902046580-2b47f47f5471",
    category: "Dental team",
    caption: "The human side of dentistry",
  },
];
export function Gallery() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <>
      <p className="notice">
        Illustrative stock photography. These images do not depict verified
        Smilecraft premises, staff, or patient outcomes.
      </p>
      <div className="filters">
        {[
          "All",
          "Clinic interior",
          "Treatment rooms",
          "Equipment",
          "Dental team",
          "Patient results",
        ].map((c) => (
          <button
            className={category === c ? "selected" : ""}
            aria-pressed={category === c}
            key={c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {gallery.map(
          (g, i) =>
            (category === "All" || g.category === category) && (
              <button key={g.id} onClick={() => setSelected(i)}>
                <Image
                  src={photo(g.id, 1000)}
                  fill
                  sizes="(max-width:700px) 100vw,50vw"
                  alt={g.caption}
                />
                <span>{g.caption} ↗</span>
              </button>
            ),
        )}
      </div>
      {category === "Patient results" && (
        <div className="empty-state">
          <h3>Real results need real consent.</h3>
          <p>
            No before-and-after photographs have been supplied with documented
            patient consent.
          </p>
        </div>
      )}
      {selected !== null && (
        <dialog
          className="lightbox"
          onCancel={(event) => {
            event.preventDefault();
            setSelected(null);
          }}
          aria-label={gallery[selected].caption}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelected(null);
            if (e.key === "ArrowRight")
              setSelected((selected + 1) % gallery.length);
            if (e.key === "ArrowLeft")
              setSelected((selected + gallery.length - 1) % gallery.length);
          }}
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          tabIndex={-1}
        >
          <button
            className="lightbox-close icon-button"
            aria-label="Close image viewer"
            onClick={() => setSelected(null)}
          >
            <X />
          </button>
          <div className="lightbox-image">
            <Image
              fill
              sizes="90vw"
              src={photo(gallery[selected].id, 1600)}
              alt={gallery[selected].caption}
            />
          </div>
          <div className="lightbox-bottom">
            <button
              className="icon-button"
              aria-label="Previous image"
              onClick={() =>
                setSelected((selected + gallery.length - 1) % gallery.length)
              }
            >
              <ArrowLeft />
            </button>
            <p>{gallery[selected].caption} · Illustrative stock image</p>
            <button
              className="icon-button"
              aria-label="Next image"
              onClick={() => setSelected((selected + 1) % gallery.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
