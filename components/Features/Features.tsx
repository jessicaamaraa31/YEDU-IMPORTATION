"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Features.module.css";

const FEATURES = [
  {
    title: "Wide range of products",
    description: "Find everything you need in one place. From electronics to household goods, we source from trusted brands worldwide.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    title: "Fast and reliable shipping",
    description: "Get your products delivered on time. We partner with trusted logistics providers to ensure safe, timely delivery to your doorstep.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Competitive pricing",
    description: "Save money with our best rates. We negotiate bulk discounts and pass the savings on to you.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

export default function Features() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="features"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="features-heading"
    >
      <div className="container">
        <h2 id="features-heading" className={styles.heading}>
          Why choose us
        </h2>
        <p className={styles.subheading}>
          Import with confidence. We handle the complexity so you can focus on your business.
        </p>
        <div className={styles.grid}>
          {FEATURES.map((feature, i) => (
            <article
              key={feature.title}
              className={styles.card}
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <div className={styles.iconWrap}>{feature.icon}</div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
