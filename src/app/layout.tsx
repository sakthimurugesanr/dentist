import type { Metadata } from "next";
import { BookingProvider } from "@/components/booking";
import { MobileBookingBar } from "@/components/clinic-visit";
import { Header } from "@/components/layout";
import { Footer } from "@/components/footer";
import { site } from "@/data/content";
import "./globals.css";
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
    description: "Your smile deserves exceptional care.",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300..700&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <BookingProvider
          online={Boolean(
            process.env.ENQUIRY_WEBHOOK_URL?.startsWith("https://"),
          )}
        >
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBookingBar />
        </BookingProvider>
      </body>
    </html>
  );
}
