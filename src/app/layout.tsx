import type { Metadata, Viewport } from "next";
import "./globals.css";
import Preloader from "@/components/layout/Preloader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import SmoothScroll from "@/components/animations/SmoothScroll";
import CursorEffect from "@/components/animations/CursorEffect";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

const title = "Ishpreet Singh | Graphic Designer & Visual Creative";
const description = "Portfolio of Ishpreet Singh: graphic designer with 6 years of experience in branding, posters, social media and YouTube thumbnails. Co-founder of InsideHost.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title, description,
  keywords: ["graphic designer", "branding", "poster design", "YouTube thumbnails", "social media design", "InsideHost"],
  openGraph: { title, description, type: "website", images: ["/images/posters/poster-1.svg"] },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#101010", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only z-[110] bg-brand px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-2 focus:top-2">Skip to content</a>
        <Preloader />
        <SmoothScroll />
        <CursorEffect />
        <ScrollProgress />
        <Navbar />
        <WhatsAppFloat />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
