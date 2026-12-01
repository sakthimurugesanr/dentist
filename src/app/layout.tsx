import type { Metadata } from "next";
import localFont from "next/font/local";
import { BookingProvider } from "@/components/booking";
import { MobileBookingBar } from "@/components/clinic-visit";
import { Header } from "@/components/layout";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import { SectionReveal } from "@/components/section-reveal";
import { site } from "@/data/content";
import "./globals.css";

const figtree = localFont({
  src: "./fonts/figtree-latin.woff2",
  weight: "400 750",
  variable: "--font-figtree",
  display: "swap",
});

const fraunces = localFont({
  src: "./fonts/fraunces-latin.woff2",
  weight: "400 600",
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  preload: false,
});
export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: "RM Dental Care | Dentist in Tiruppur",
    template: "%s | RM Dental Care",
  },
  description:
    "Visit RM Dental Care in Anupparpalayam Pudur, Tiruppur. Explore treatments, clinic hours, and appointment options.",
  openGraph: {
    title: "RM Dental Care",
    description:
      "Dental check-ups and treatment in Anupparpalayam Pudur, Tiruppur.",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${fraunces.variable}`}
      data-type="service"
      data-radius="soft"
      data-scroll-behavior="smooth"
    >
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
      </head>
      <body>
        <Providers>
          <BookingProvider
            online={Boolean(
              process.env.ENQUIRY_WEBHOOK_URL?.startsWith("https://"),
            )}
          >
            <Header />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <SectionReveal />
            <Footer />
            <MobileBookingBar />
          </BookingProvider>
        </Providers>
      </body>
    </html>
  );
}
