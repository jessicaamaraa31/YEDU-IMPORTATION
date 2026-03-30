"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./ImageSlider.module.css";

const SLIDES = [
  {
    id: 1,
    src: "https://picsum.photos/800/500?random=10",
    alt: "Cargo containers at port - import logistics",
  },
  {
    id: 2,
    src: "https://picsum.photos/800/500?random=11",
    alt: "Warehouse storage - quality products",
  },
  {
    id: 3,
    src: "https://picsum.photos/800/500?random=12",
    alt: "Shipping and delivery - on-time service",
  },
  {
    id: 4,
    src: "https://picsum.photos/800/500?random=13",
    alt: "Electronics and gadgets - imported goods",
  },
];

export default function ImageSlider() {
  const [active, setActive] = useState(0);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  useEffect(() => {
    if (!isVisible) return;
    const id = setInterval(() => {
      setActive((p) => (p + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(id);
  }, [isVisible]);

  return (
    <section
      ref={ref}
      id="gallery"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="slider-heading"
    >
      <div className="container">
        <h2 id="slider-heading" className={styles.heading}>
          What we import
        </h2>
        <p className={styles.subheading}>
          From electronics to beauty products, we source quality goods from trusted brands worldwide.
        </p>
        <div className={styles.slider}>
          <div className={styles.track} style={{ transform: `translateX(-${active * 100}%)` }}>
            {SLIDES.map((slide) => (
              <div key={slide.id} className={styles.slide}>
                <div className={styles.imageWrap}>
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className={styles.image}
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowPrev}`}
            onClick={() => setActive((p) => (p - 1 + SLIDES.length) % SLIDES.length)}
            aria-label="Previous slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowNext}`}
            onClick={() => setActive((p) => (p + 1) % SLIDES.length)}
            aria-label="Next slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
        <div className={styles.dots} role="tablist" aria-label="Image gallery">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`View image ${i + 1}`}
              className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
