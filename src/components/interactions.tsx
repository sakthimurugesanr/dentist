"use client";
import { useMemo, useState } from "react";
import { ClinicImage } from "@/components/clinic-image";
import Link from "next/link";
import TextField from "@mui/material/TextField";
import Pagination from "@mui/material/Pagination";
import MenuItem from "@mui/material/MenuItem";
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
        <TextField
          select
          id={`${kind}-category`}
          label="Category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setPage(1);
          }}
        >
          {categories.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          id={`${kind}-search`}
          label={`Search ${kind}`}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
        />
      </div>
      <div className="treatment-grid">
        {result.slice((page - 1) * 6, page * 6).map((t) => (
          <Link key={t.slug} className="treatment-card" href={t.href}>
            {t.image && (
              <div className="listing-image">
                <ClinicImage
                  src={t.image}
                  fill
                  sizes="(max-width:700px) 100vw,33vw"
                  alt={
                    kind === "treatments"
                      ? ""
                      : "Illustrative stock photography; not actual clinic staff"
                  }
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
        <Pagination
          className="clinic-pagination"
          aria-label={`${kind} pages`}
          count={Math.ceil(result.length / 6)}
          page={page}
          onChange={(_, nextPage) => setPage(nextPage)}
          color="primary"
          shape="rounded"
          siblingCount={0}
        />
      )}
    </>
  );
}
