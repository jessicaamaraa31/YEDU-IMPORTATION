import type { Metadata } from "next";
import { Outfit, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import ScrollProgress from "@/components/ScrollProgress/ScrollProgress";
import CookieBanner from "@/components/CookieBanner/CookieBanner";
import FloatingCTA from "@/components/FloatingCTA/FloatingCTA";
import Popup from "@/components/Popup/Popup";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://the-yedu-importation.com"),
  title: {
    default: "The Yedu Importation | Reliable Import Services for Quality Products",
    template: "%s | The Yedu Importation",
  },
  description:
    "Reliable importation services for businesses in Ghana. Import with confidence, deliver with ease. Quality products at competitive prices.",
  openGraph: {
    title: "The Yedu Importation | Reliable Import Services",
    description:
      "Reliable importation services for businesses in Ghana. Import with confidence, deliver with ease.",
    type: "website",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Yedu Importation | Reliable Import Services",
    description: "Reliable importation services for businesses in Ghana.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${sora.variable}`}
    >
      <body>
        <a href="#main-content" className="skipLink">
          Skip to main content
        </a>
        <ScrollProgress />
        <Navbar />
        {children}
        <FloatingCTA />
        <ScrollToTop />
        <CookieBanner />
        <Popup />
      </body>
    </html>
  );
}
