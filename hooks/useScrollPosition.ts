"use client";

import { useEffect, useState } from "react";

export function useScrollPosition(threshold = 500) {
  const [pastThreshold, setPastThreshold] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setPastThreshold(y > threshold);
      setScrolled(y > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return { pastThreshold, scrolled };
}
