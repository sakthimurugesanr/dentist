import { site, clinicPhotos } from "@/data/content";

const hours = [
  { opens: "09:30", closes: "14:00" },
  { opens: "16:30", closes: "20:30" },
];
const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function ClinicStructuredData() {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: site.name,
    ...(url ? { url, image: new URL(clinicPhotos.room.src, url).href } : {}),
    telephone: site.phone,
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Kalaivani Theatre, 8/134, Avinashi–Tiruppur Road, Anupparpalayam Pudur",
      addressLocality: "Tiruppur",
      addressRegion: "Tamil Nadu",
      postalCode: "641603",
      addressCountry: "IN",
    },
    hasMap: site.directions,
    sameAs: [site.listing],
    openingHoursSpecification: hours.map((window) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      ...window,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
