"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Stats.module.css";

const STATS = [
  { value: 10000, suffix: "+", label: "Users" },
  { value: 99.9, suffix: "%", label: "Uptime" },
  { value: 50, suffix: "M+", label: "Tasks Completed" },
];

function useCountUp(end: number, suffix: string, decimals: number, isVisible: boolean) {
  const [count, setCount] = useState(0);
  const duration = 2000;
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setCount(end);
      return;
    }

    let rafId: number;

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = end * eased;

      setCount(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [end, isVisible]);

  const display = decimals > 0 ? count.toFixed(decimals) : Math.round(count);
  return `${display}${suffix}`;
}

function StatItem({
  value,
  suffix,
  label,
  decimals,
  isVisible,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  decimals: number;
  isVisible: boolean;
  delay: number;
}) {
  const displayValue = useCountUp(value, suffix, decimals, isVisible);

  return (
    <div className={styles.stat} style={{ animationDelay: `${delay}ms` }}>
      <span className={styles.value}>{displayValue}</span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}

export default function Stats() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="stats"
      className={`${styles.section} ${isVisible ? styles.visible : ""}`}
      aria-labelledby="stats-heading"
    >
      <div className="container">
        <h2 id="stats-heading" className="visually-hidden">
          Our track record
        </h2>
        <div className={styles.grid}>
          <StatItem
            value={STATS[0].value}
            suffix={STATS[0].suffix}
            label={STATS[0].label}
            decimals={0}
            isVisible={isVisible}
            delay={0}
          />
          <StatItem
            value={STATS[1].value}
            suffix={STATS[1].suffix}
            label={STATS[1].label}
            decimals={1}
            isVisible={isVisible}
            delay={150}
          />
          <StatItem
            value={STATS[2].value}
            suffix={STATS[2].suffix}
            label={STATS[2].label}
            decimals={0}
            isVisible={isVisible}
            delay={300}
          />
        </div>
      </div>
    </section>
  );
}
