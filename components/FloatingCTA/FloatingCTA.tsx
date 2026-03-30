"use client";

import { useScrollPosition } from "@/hooks/useScrollPosition";
import styles from "./FloatingCTA.module.css";

export default function FloatingCTA() {
  const { pastThreshold } = useScrollPosition(400);

  return (
    <div
      className={`${styles.wrapper} ${pastThreshold ? styles.visible : ""}`}
      aria-hidden="true"
    >
      <a href="#cta" className={styles.cta}>
        Get a Quote
      </a>
    </div>
  );
}
