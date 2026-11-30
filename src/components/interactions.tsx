"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ExplorerKind, ExplorerItem } from "@/data/explorer";
export function Explorer({
  kind,
  items,
  categories,
}: {
  kind: ExplorerKind;
  items: ExplorerItem[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const data = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        searchText: `${item.title} ${item.text}`.toLowerCase(),
      })),
    [items],
  );
  const result = useMemo(() => {
    const term = query.trim().toLowerCase();
    return data.filter(
      (item) =>
        (category === "All" || item.label === category) &&
        item.searchText.includes(term),
    );
  }, [data, category, query]);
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
          <Link key={t.slug} className="treatment-card" href={t.href}>
            {t.image && (
              <div className="listing-image">
                <Image
                  src={t.image}
                  fill
                  sizes="(max-width:700px) 100vw,33vw"
                  alt="Illustrative stock photography; not actual clinic staff"
                />
              </div>
            )}
            <span className="eyebrow">{t.label}</span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            {t.requiresConfirmation && (
              <p className="demo-label">Confirm availability</p>
            )}
            {kind === "dentists" && (
              <p className="demo-label">
                Sample role · credentials awaiting verification
              </p>
            )}
            <span className="text-link">
              {kind === "blog"
                ? "Read article"
                : t.href === "/contact"
                  ? "Contact the clinic"
                  : "Explore details"}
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
