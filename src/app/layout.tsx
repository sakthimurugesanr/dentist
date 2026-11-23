import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Providers } from "@/components/providers";
import { Header, Footer } from "@/components/layout";
import { site } from "@/data/content";
import "./globals.css";
const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: "Smilecraft Dental Care | Thoughtful dentistry. Personal care.",
    template: "%s | Smilecraft Dental Care",
  },
  description:
    "Explore thoughtful dental care, treatment options, and appointment enquiries at Smilecraft. Demonstration website; clinic information awaiting verification.",
  openGraph: {
    title: "Smilecraft Dental Care",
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
    <html lang="en" suppressHydrationWarning>
      <body className={geist.variable}>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
