"use client";

import { useRef } from "react";
import { useParallax } from "@/hooks/useParallax";
import styles from "./Hero.module.css";

const HERO_VIDEO =
  "https://cdn.coverr.co/videos/coverr-cargo-ship-at-port-4173981/4173981_preview.mp4";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const parallaxOffset = useParallax(0.5);

  return (
    <section id="hero" className={styles.hero} aria-label="Hero section">
      <div className={styles.videoWrap}>
        <video
          ref={videoRef}
          className={styles.video}
          style={{ transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.08)` }}
          autoPlay
          muted
          loop
          playsInline
          poster="https://picsum.photos/1920/1080?random=1"
          aria-hidden
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className={styles.overlay} />
      </div>

      <div className={`${styles.content} container`}>
        <h1 className={styles.headline}>
          Import with Confidence, Deliver with Ease
        </h1>
        <p className={styles.subheadline}>
          Reliable importation services for businesses in Ghana. Quality
          products at competitive prices from trusted global brands.
        </p>
        <a href="#cta" className={styles.cta}>
          Get a Quote
        </a>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollLine} />
      </div>
    </section>
  );
}
