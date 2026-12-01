import {
  articles,
  dentists,
  photo,
  treatmentCatalogue,
  treatmentCategories,
} from "@/data/content";
import { getTreatmentImage } from "@/data/treatment-images";

export type ExplorerKind = "treatments" | "dentists" | "blog";

export type ExplorerItem = {
  slug: string;
  title: string;
  label: string;
  text: string;
  href: string;
  image?: string;
  requiresConfirmation?: boolean;
};

export function getExplorer(kind: ExplorerKind) {
  const items: ExplorerItem[] =
    kind === "treatments"
      ? treatmentCatalogue.map((item) => ({
          slug: item.slug,
          title: item.title,
          label: item.category,
          text: item.description,
          href: item.href,
          image: getTreatmentImage(item.slug),
          requiresConfirmation: item.requiresConfirmation,
        }))
      : kind === "dentists"
        ? dentists.map((item) => ({
            slug: item.slug,
            title: item.name,
            label: item.role,
            text: item.bio,
            image: photo(item.image, 700),
            href: `/dentists/${item.slug}`,
          }))
        : articles.map((item) => ({
            slug: item.slug,
            title: item.title,
            label: item.category,
            text: item.topic,
            image: photo(item.image, 700),
            href: `/blog/${item.slug}`,
          }));

  return {
    items,
    categories: [
      "All",
      ...(kind === "treatments"
        ? treatmentCategories.filter((category) =>
            items.some((item) => item.label === category),
          )
        : new Set(items.map((item) => item.label))),
    ],
  };
}
