"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./TrustedBy.module.css";

const BRANDS = [
  { name: "Samsung", logo: "https://placehold.co/120x40/1a1a1a/e5e5e5?text=Samsung" },
  { name: "Unilever", logo: "https://placehold.co/120x40/1a1a1a/e5e5e5?text=Unilever" },
  { name: "Procter & Gamble", logo: "https://placehold.co/120x40/1a1a1a/e5e5e5?text=P%26G" },
  { name: "Nestle", logo: "https://placehold.co/120x40/1a1a1a/e5e5e5?text=Nestle" },
  { name: "LG", logo: "https://placehold.co/120x40/1a1a1a/e5e5e5?text=LG" },
  { name: "Philips", logo: "https://placehold.co/120x40/1a1a1a/e5e5e5?text=Philips" },
];

export default function TrustedBy() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="trusted-by"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="trusted-heading"
    >
      <div className="container">
        <h2 id="trusted-heading" className={styles.heading}>
          Proudly importing quality products from top brands
        </h2>
        <div className={styles.logoGrid}>
          {BRANDS.map((brand, i) => (
            <div
              key={brand.name}
              className={styles.logoWrap}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={120}
                height={40}
                className={styles.logo}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
