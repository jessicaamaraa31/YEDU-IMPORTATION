"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./HowItWorks.module.css";

const STEPS = [
  {
    number: "01",
    title: "Browse our wide range of imported products",
    description: "Explore our catalog of quality products from trusted global brands.",
  },
  {
    number: "02",
    title: "Select the items you need",
    description: "Choose products, quantities, and specifications. We will confirm availability.",
  },
  {
    number: "03",
    title: "Place your order and we handle the rest",
    description: "From customs clearance to logistics, we manage every detail of the import process.",
  },
  {
    number: "04",
    title: "Get your products delivered to your doorstep",
    description: "Receive your order on time, in perfect condition, with full traceability.",
  },
];

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="how-it-works"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="how-heading"
    >
      <div className="container">
        <h2 id="how-heading" className={styles.heading}>
          How it works
        </h2>
        <p className={styles.subheading}>
          Four simple steps to get quality imported products delivered to you.
        </p>
        <div className={styles.steps}>
          {STEPS.map((step, i) => (
            <article
              key={step.number}
              className={styles.step}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <span className={styles.number}>{step.number}</span>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className={styles.connector} aria-hidden="true" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
