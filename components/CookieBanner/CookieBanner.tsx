"use client";

import { useState, useEffect } from "react";
import styles from "./CookieBanner.module.css";

const STORAGE_KEY = "yedu-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(STORAGE_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className={styles.banner}
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
    >
      <div className={styles.content}>
        <p className={styles.text}>
          We use cookies to improve your experience and analyze site traffic.
          By continuing, you consent to our use of cookies.
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.decline}
            onClick={handleDecline}
          >
            Decline
          </button>
          <button
            type="button"
            className={styles.accept}
            onClick={handleAccept}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
