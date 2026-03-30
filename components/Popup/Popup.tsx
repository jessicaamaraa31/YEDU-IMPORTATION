"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./Popup.module.css";

const STORAGE_KEY = "yedu-popup-seen";

export default function Popup() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    const seen = sessionStorage.getItem(STORAGE_KEY);
    if (seen) return;

    const show = () => {
      if (shownRef.current) return;
      shownRef.current = true;
      setOpen(true);
    };

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const total = scrollHeight - clientHeight;
      if (total > 0 && scrollTop / total > 0.25) show();
    };

    const timer = setTimeout(show, 8000);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) close();
  };

  useEffect(() => {
    if (!mounted) return;
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, mounted]);

  if (!open) return null;

  return (
    <div
      className={styles.overlay}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
      aria-describedby="popup-desc"
    >
      <div className={styles.modal}>
        <button
          type="button"
          className={styles.close}
          onClick={close}
          aria-label="Close"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <h2 id="popup-title" className={styles.title}>
          Get a Free Quote
        </h2>
        <p id="popup-desc" className={styles.text}>
          Ready to import with confidence? Our team will respond within 24 hours with competitive rates.
        </p>
        <a href="#cta" className={styles.cta} onClick={close}>
          Get a Quote
        </a>
      </div>
    </div>
  );
}
