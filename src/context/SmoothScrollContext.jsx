import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

    gsap.registerPlugin(ScrollTrigger);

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

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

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

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleRefresh);
    document.fonts?.ready?.then(handleRefresh);

    const refreshTimer = setTimeout(handleRefresh, 200);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener("load", handleRefresh);
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(updateTicker);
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
