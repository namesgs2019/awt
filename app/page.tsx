import type { Metadata } from "next";
import { HomePageClient } from "@/components/HomePageClient";

export const metadata: Metadata = {
  title: "AWT | Advanced Water Technology for Water Treatment & Reuse",
  description:
    "AWT (Advanced Water Technology) develops ECM water treatment systems for industrial water, wastewater, and water reuse, plus ELYSIAN Pool & Spa water purification.",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      ko: "/ko/",
      "x-default": "/"
    }
  },
  openGraph: {
    title: "AWT | Advanced Water Technology for Water Treatment & Reuse",
    description:
      "AWT (Advanced Water Technology) develops ECM water treatment systems for industrial water, wastewater, and water reuse, plus ELYSIAN Pool & Spa water purification.",
    url: "https://adwatertech.com/",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "AWT | Advanced Water Technology for Water Treatment & Reuse",
    description:
      "AWT (Advanced Water Technology) develops ECM water treatment systems for industrial water, wastewater, and water reuse, plus ELYSIAN Pool & Spa water purification.",
    images: ["https://adwatertech.com/images/awt_logo.png"]
  }
};

export default function HomePage() {
  return <HomePageClient />;
}
