import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
  title: "AWT | Advanced Water Technology for Water Treatment & Reuse",
  description:
    "AWT (Advanced Water Technology) develops ECM water treatment systems for industrial water, wastewater, and water reuse, plus ELYSIAN Pool & Spa water purification.",
  keywords: [
    "AWT",
    "AWT water",
    "Advanced Water Technology",
    "water treatment",
    "water purification",
    "water reuse",
    "wastewater treatment",
    "ECM water treatment",
    "ELYSIAN Pool & Spa",
    "ELYSIAN pool water purification"
  ],
  metadataBase: new URL("https://adwatertech.com"),
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      ko: "/ko/",
      "x-default": "/"
    }
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico"
  },
  openGraph: {
    type: "website",
    title: "AWT | Advanced Water Technology for Water Treatment & Reuse",
    description:
      "AWT (Advanced Water Technology) develops ECM water treatment systems for industrial water, wastewater, and water reuse, plus ELYSIAN Pool & Spa water purification.",
    url: "https://adwatertech.com",
    siteName: "AWT | Advanced Water Technology",
    images: [
      {
        url: "https://adwatertech.com/images/awt_logo.png",
        width: 1200,
        height: 630,
        alt: "AWT Advanced Water Technology logo"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AWT | Advanced Water Technology for Water Treatment & Reuse",
    description:
      "AWT (Advanced Water Technology) develops ECM water treatment systems for industrial water, wastewater, and water reuse, plus ELYSIAN Pool & Spa water purification.",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  }
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://adwatertech.com/#organization",
  name: "AWT",
  alternateName: "Advanced Water Technology",
  url: "https://adwatertech.com",
  logo: "https://adwatertech.com/images/awt_logo.png",
  description:
    "AWT (Advanced Water Technology) develops ECM-based water treatment systems that combine electrocoagulation and ceramic membrane filtration for water purification, industrial water, wastewater treatment, water reuse, desalination pretreatment, ELYSIAN Pool & Spa water purification, and MOU-based cooperation in Vietnam and Phu Tho Province.",
  knowsAbout: [
    "ECM water treatment",
    "Electrocoagulation",
    "Ceramic membrane filtration",
    "Industrial water treatment",
    "Industrial wastewater treatment",
    "Water reuse",
    "RO pretreatment",
    "Water treatment",
    "Water purification",
    "ELYSIAN Pool & Spa",
    "Pool and spa water treatment",
    "Vietnam water cooperation",
    "Phu Tho Province water infrastructure",
    "MOU-based project development"
  ]
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://adwatertech.com/#website",
  name: "AWT",
  alternateName: "Advanced Water Technology",
  url: "https://adwatertech.com",
  publisher: {
    "@id": "https://adwatertech.com/#organization"
  },
  inLanguage: "en"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, websiteJsonLd]) }}
        />
        <GoogleAnalytics />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
