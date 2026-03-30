"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import styles from "./ParallaxSection.module.css";

export default function ParallaxSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const diff = center - viewportCenter;
      setOffset(diff * 0.15);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="parallax-showcase"
      className={styles.section}
      aria-label="Import showcase"
    >
      <div className={styles.bgLayer} style={{ transform: `translateY(${offset}px)` }}>
        <Image
          src="https://picsum.photos/1920/800?random=20"
          alt="Import and logistics - global trade"
          fill
          sizes="100vw"
          className={styles.bgImage}
        />
        <div className={styles.bgOverlay} />
      </div>
      <div className={styles.content}>
        <h2 className={styles.heading}>Global reach, local delivery</h2>
        <p className={styles.text}>
          We source from trusted suppliers worldwide and deliver to your doorstep in Ghana.
        </p>
        <a href="#cta" className={styles.cta}>
          Start Importing
        </a>
      </div>
    </section>
  );
}
