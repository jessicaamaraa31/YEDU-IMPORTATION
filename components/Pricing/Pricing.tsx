"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Pricing.module.css";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: "Perfect for small orders and individuals",
    features: [
      "Up to 5 product categories",
      "Standard shipping (14-21 days)",
      "Email support",
      "Basic customs handling",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    id: "yedu",
    name: "Yedu Import Plan",
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: "Designed for nail product and beauty imports",
    features: [
      "All Starter features",
      "Discounted shipping for bulk Yedu nail products",
      "Dedicated customs-handling assistance",
      "Priority processing",
      "Account manager",
    ],
    cta: "Get a Quote",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: 199,
    yearlyPrice: 159,
    description: "For large-scale business imports",
    features: [
      "Unlimited product categories",
      "Express shipping (7-10 days)",
      "24/7 priority support",
      "Full logistics management",
      "Custom solutions",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="pricing"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <h2 id="pricing-heading" className={styles.heading}>
          Simple, transparent pricing
        </h2>
        <p className={styles.subheading}>
          Choose the plan that fits your import needs. Switch or cancel anytime.
        </p>

        <div className={styles.toggleWrap}>
          <span className={!yearly ? styles.toggleActive : ""}>Monthly</span>
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setYearly(!yearly)}
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle monthly or yearly billing"
          >
            <span className={styles.toggleThumb} />
          </button>
          <span className={yearly ? styles.toggleActive : ""}>Yearly</span>
          <span className={styles.saveBadge}>Save 20%</span>
        </div>

        <div className={styles.grid}>
          {PLANS.map((plan, i) => (
            <article
              key={plan.id}
              className={`${styles.card} ${plan.highlighted ? styles.highlighted : ""}`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {plan.highlighted && (
                <span className={styles.badge}>Most Popular</span>
              )}
              <h3 className={styles.planName}>{plan.name}</h3>
              <p className={styles.planDescription}>{plan.description}</p>
              <div className={styles.priceWrap}>
                <span className={styles.currency}>GHS</span>
                <span className={styles.price}>
                  {yearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className={styles.period}>/month</span>
              </div>
              {yearly && (
                <p className={styles.yearlyNote}>Billed annually</p>
              )}
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`${styles.cta} ${plan.highlighted ? styles.ctaPrimary : ""}`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
