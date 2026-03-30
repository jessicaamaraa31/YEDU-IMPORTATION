"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import CountdownTimer from "@/components/CountdownTimer/CountdownTimer";
import ContactForm from "@/components/ContactForm/ContactForm";
import styles from "./CTA.module.css";

export default function CTA() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="cta"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="cta-heading"
    >
      <div className="container">
        <div className={styles.content}>
          <CountdownTimer targetDate={new Date("2027-01-01T00:00:00")} />
          <h2 id="cta-heading" className={styles.headline}>
            Ready to import with confidence?
          </h2>
          <p className={styles.subtext}>
            Get a free quote today. Our team will respond within 24 hours with
            competitive rates and a clear timeline.
          </p>
          <ContactForm />
          <div className={styles.actions}>
            <a href="mailto:jessicamadarkoayedu@gmail.com" className={styles.primary}>
              Email Us
            </a>
            <a href="tel:0243447192" className={styles.secondary}>
              Call 024 344 7192
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
