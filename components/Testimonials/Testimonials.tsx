"use client";

import { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Testimonials.module.css";

const TESTIMONIALS = [
  {
    id: 1,
    quote: "The Yedu Importation made our first bulk order effortless. From quote to delivery, everything was transparent and on time.",
    author: "Grace Addo",
    role: "Retail Owner, Accra",
  },
  {
    id: 2,
    quote: "We import nail products monthly. The Yedu Import Plan saves us significant shipping costs and the customs handling is flawless.",
    author: "Ama Osei",
    role: "Beauty Supply, Kumasi",
  },
  {
    id: 3,
    quote: "Fast, reliable, and competitively priced. We have switched all our electronics imports to The Yedu Importation.",
    author: "Kwame Boateng",
    role: "Tech Retailer",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  useEffect(() => {
    if (!isVisible) return;
    const id = setInterval(() => {
      setActive((p) => (p + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(id);
  }, [isVisible]);

  return (
    <section
      ref={ref}
      id="testimonials"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <h2 id="testimonials-heading" className={styles.heading}>
          Trusted by businesses across Ghana
        </h2>
        <div className={styles.carousel}>
          {TESTIMONIALS.map((t, i) => (
            <blockquote
              key={t.id}
              className={`${styles.slide} ${i === active ? styles.slideActive : ""}`}
              aria-hidden={i !== active}
            >
              <p className={styles.quote}>"{t.quote}"</p>
              <footer className={styles.footer}>
                <cite className={styles.author}>{t.author}</cite>
                <span className={styles.role}>{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
        <div className={styles.dots} role="tablist" aria-label="Testimonials">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`View testimonial ${i + 1}`}
              className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
