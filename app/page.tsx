import type { Metadata } from "next";
import Hero from "@/components/Hero/Hero";
import TrustedBy from "@/components/TrustedBy/TrustedBy";
import Features from "@/components/Features/Features";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Stats from "@/components/Stats/Stats";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import ParallaxSection from "@/components/ParallaxSection/ParallaxSection";
import Testimonials from "@/components/Testimonials/Testimonials";
import Pricing from "@/components/Pricing/Pricing";
import FAQ from "@/components/FAQ/FAQ";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "The Yedu Importation | Reliable Import Services for Quality Products",
  description:
    "Reliable importation services for businesses in Ghana. Import with confidence, deliver with ease. Quality products at competitive prices.",
};

export default function Home() {
  return (
    <>
      <main id="main-content" className={styles.main}>
        <Hero />
        <TrustedBy />
        <Features />
        <HowItWorks />
        <Stats />
        <ImageSlider />
        <ParallaxSection />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
