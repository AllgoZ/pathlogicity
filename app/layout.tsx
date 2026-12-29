import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { getEnquiry, getNavigation, getSettings } from "@/lib/content";
import { Nav } from "@/components/navigation/Nav";
import { JourneyRail } from "@/components/navigation/JourneyRail";
import { RouteSpine } from "@/components/navigation/RouteSpine";
import { MobileActionBar } from "@/components/navigation/MobileActionBar";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { SurfaceMorph } from "@/components/providers/SurfaceMorph";
import { MobileMotion } from "@/components/providers/MobileMotion";
import { EnquireBlock } from "@/components/contact/EnquireBlock";
import { Footer } from "@/components/footer/Footer";

/**
 * Client round 5 — "a contemporary sans-serif such as Inter/Manrope … bold, architectural headlines":
 * Manrope carries headlines and numerals, Inter carries body copy and labels.
 */
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Path Logicity — India's Largest Multimodal Logistics Hub · Dobbaspet, Bengaluru",
    template: "%s · Path Logicity",
  },
  description: "India’s largest integrated Multimodal Logistics Park Ecosystem on NH-648 (STRR) at Dobbaspet, Bengaluru to move enterprise supply chains faster.",
};

export const viewport: Viewport = {
  themeColor: "#f8f8f5",
  colorScheme: "light",
};

/** Placeholder labels are hidden for visitors; ?annotations=on shows them for internal review */
const annotationsScript = `try{if(new URLSearchParams(location.search).get('annotations')==='on')document.documentElement.dataset.annotations='on'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettings();
  return (
    <html lang="en-IN" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: annotationsScript }} />
      </head>
      <body>
        <SmoothScroll />
        <SurfaceMorph />
        <MobileMotion />
        <Nav items={getNavigation()} settings={settings} />
        {/* M12 — route changes: old page lifts away, new page wipes up over a light curtain */}
        <ViewTransition default="page-wipe">
          <main id="main">{children}</main>
        </ViewTransition>
        <EnquireBlock content={getEnquiry()} settings={settings} />
        <Footer navigation={getNavigation()} settings={settings} />
        <RouteSpine />
        <JourneyRail />
        <MobileActionBar settings={settings} />
      </body>
    </html>
  );
}
