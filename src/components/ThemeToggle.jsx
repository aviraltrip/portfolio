import { Moon, Sun } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(() =>
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark")
  );
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const handleThemeChange = () => {
      setIsDarkMode(document.documentElement.classList.contains("dark"));
    };
    window.addEventListener("theme-changed", handleThemeChange);
    return () => window.removeEventListener("theme-changed", handleThemeChange);
  }, []);

  const toggleTheme = (event) => {
    if (isTransitioningRef.current) return;

    const root = document.documentElement;
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const newDarkMode = !isDarkMode;

    const updateDOM = () => {
      if (newDarkMode) {
        root.classList.add("dark");
        root.style.colorScheme = "dark";
        localStorage.setItem("theme", "dark");
      } else {
        root.classList.remove("dark");
        root.style.colorScheme = "light";
        localStorage.setItem("theme", "light");
      }
      setIsDarkMode(newDarkMode);
      window.dispatchEvent(new Event("theme-changed"));
    };

    if (!document.startViewTransition || isReducedMotion) {
      updateDOM();
      return;
    }

    const rect = event.currentTarget?.getBoundingClientRect();
    const x =
      event.clientX && event.clientX > 0
        ? event.clientX
        : rect
          ? rect.left + rect.width / 2
          : window.innerWidth / 2;
    const y =
      event.clientY && event.clientY > 0
        ? event.clientY
        : rect
          ? rect.top + rect.height / 2
          : window.innerHeight / 2;

    const vw = Math.max(window.innerWidth, document.documentElement.clientWidth);
    const vh = Math.max(
      window.innerHeight,
      document.documentElement.clientHeight,
      window.visualViewport?.height || 0
    );
    const r = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) + 20;

    root.style.setProperty("--x", `${x}px`);
    root.style.setProperty("--y", `${y}px`);
    root.style.setProperty("--r", `${r}px`);

    isTransitioningRef.current = true;

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        updateDOM();
      });
    });

    transition.finished.finally(() => {
      isTransitioningRef.current = false;
      root.style.removeProperty("--x");
      root.style.removeProperty("--y");
      root.style.removeProperty("--r");
    });
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={cn(
        "p-2 rounded-full bg-card shadow-md",
        "transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        "hover:bg-card/80"
      )}
    >
      {isDarkMode ? (
        <Sun className="h-5 w-5 text-yellow-300" />
      ) : (
        <Moon className="h-5 w-5 text-blue-900" />
      )}
    </button>
  );
};