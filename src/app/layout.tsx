import type { Metadata } from "next";
import { Bodoni_Moda, Cinzel, Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppWidget } from "@/components/shared/WhatsAppWidget";
import { OfferConsultationPopup } from "@/components/shared/OfferConsultationPopup";
import { COMPANY } from "@/data/company";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "../fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
  variable: "--font-jakarta-local",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.domain),
  title: {
    default: "RichMan Associate | Business Setup, Accounting & Corporate Advisory in Dubai, UAE",
    template: "%s",
  },
  description:
    "Strategic business setup, Mainland & Free Zone company formation, IFRS accounting, Corporate Tax, VAT, and corporate advisory services in Dubai, United Arab Emirates.",
  alternates: {
    canonical: COMPANY.domain,
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: COMPANY.name,
    url: COMPANY.domain,
    images: [
      {
        url: "/images/hero-dubai-poster.jpg",
        width: 1280,
        height: 720,
        alt: "Dubai Skyline — RichMan Associate Corporate Advisory",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodoniModa.variable} ${cinzel.variable} ${manrope.variable} ${plusJakartaSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              organizationSchema(),
              localBusinessSchema(),
              websiteSchema(),
            ]),
          }}
        />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppWidget />
        <OfferConsultationPopup />
      </body>
    </html>
  );
}
