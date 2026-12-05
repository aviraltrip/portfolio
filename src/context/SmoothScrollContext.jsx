import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";

const SmoothScrollContext = createContext(null);

export const useLenis = () => {
  return useContext(SmoothScrollContext);
};

export const SmoothScrollProvider = ({ children }) => {
  const lenisRef = useRef(null);
  const [lenisState, setLenisState] = useState(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      lerp: prefersReducedMotion ? 1 : 0.075,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;
    setLenisState(lenis);
    if (typeof window !== "undefined") {
      window.__lenis = lenis;
    }

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      let targetEl = null;
      try {
        targetEl = document.querySelector(href);
      } catch {
        return;
      }
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl, {
          offset: -65,
          duration: 1.4,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    };

    document.addEventListener("click", handleAnchorClick, { passive: false });

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      lenis.destroy();
      lenisRef.current = null;
      if (typeof window !== "undefined" && window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  const scrollTo = useCallback((target, options = {}) => {
    if (!lenisRef.current) {
      if (typeof target === "string") {
        try {
          const el = document.querySelector(target);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        } catch {
          return;
        }
      }
      return;
    }
    lenisRef.current.scrollTo(target, {
      offset: -65,
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      ...options,
    });
  }, []);

  const contextValue = useMemo(
    () => ({ lenis: lenisState, scrollTo }),
    [lenisState, scrollTo]
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
