"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./FAQ.module.css";

const ITEMS = [
  {
    id: "faq-1",
    question: "How long does the import process take?",
    answer:
      "Standard shipping typically takes 14-21 days from order confirmation. Express options are available for 7-10 day delivery. We keep you updated at every step of the process.",
  },
  {
    id: "faq-2",
    question: "What products can you import?",
    answer:
      "We import a wide range of products including electronics, household goods, beauty and nail products, clothing, and more. Contact us with your specific needs and we will confirm availability and pricing.",
  },
  {
    id: "faq-3",
    question: "Do you handle customs and duties?",
    answer:
      "Yes. We manage the full import process including customs clearance and duty payments. Our team ensures all documentation is correct to avoid delays.",
  },
  {
    id: "faq-4",
    question: "What is the minimum order value?",
    answer:
      "Minimum order values vary by plan. The Starter plan has no minimum, while Yedu Import Plan and Enterprise plans offer better rates for larger orders. Get a quote to see what works for you.",
  },
  {
    id: "faq-5",
    question: "How do I track my order?",
    answer:
      "Once your order ships, you will receive a tracking number and link. You can also log in to your account to see real-time status updates.",
  },
  {
    id: "faq-6",
    question: "Can I get a quote before committing?",
    answer:
      "Absolutely. Fill out our contact form or call us at 0243447192. We will provide a detailed quote with no obligation.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={ref}
      id="faq"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <h2 id="faq-heading" className={styles.heading}>
          Frequently asked questions
        </h2>
        <p className={styles.subheading}>
          Everything you need to know about our import services.
        </p>
        <div className={styles.list}>
          {ITEMS.map((item, i) => {
            const isOpen = openId === item.id;
            return (
              <article
                key={item.id}
                className={styles.item}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <button
                  type="button"
                  className={styles.trigger}
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-answer`}
                  id={`${item.id}-question`}
                >
                  <span>{item.question}</span>
                  <span
                    className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                    aria-hidden
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`${item.id}-answer`}
                  className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`}
                  aria-labelledby={`${item.id}-question`}
                  role="region"
                >
                  <div className={styles.panelInner}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
