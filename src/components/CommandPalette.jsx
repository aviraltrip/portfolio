import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, CornerDownLeft, Hash, Search } from "lucide-react";
import { useLenis } from "@/context/SmoothScrollContext";

const PALETTE_ITEMS = [
  { group: "Sections", label: "~/experience", target: "#experience" },
  { group: "Sections", label: "~/skills", target: "#skills" },
  { group: "Sections", label: "~/projects", target: "#projects" },
  { group: "Sections", label: "~/open-source", target: "#open-source" },
  { group: "Sections", label: "~/contact", target: "#contact" },
  { group: "Work", label: "NyRock · Software Development Intern", target: "#experience" },
  { group: "Projects", label: "ResQRoute", sub: "Next.js · TypeScript · Twilio", href: "https://res-q-route-psi.vercel.app/" },
  { group: "Projects", label: "Son of Aviral - CP Coach", sub: "LangGraph · Python · Gemini", href: "https://son-of-aviral-cp-coach.streamlit.app/" },
  { group: "Projects", label: "PulsePoint - AI Family Health Network", sub: "Python · FastAPI · RAG", href: "https://pulsepoint-zeta.vercel.app/" },
  { group: "Projects", label: "Clash Royale ML Deck Predictor", sub: "Python · Scikit-Learn", href: "https://cr-analytics-five.vercel.app/" },
  { group: "Projects", label: "URL Shortener", sub: "Go · Fiber · PostgreSQL · Redis", href: "https://github.com/aviraltrip/URL-Shortener" },
  { group: "Elsewhere", label: "GitHub", sub: "@aviraltrip", href: "https://github.com/aviraltrip" },
  { group: "Elsewhere", label: "LinkedIn", sub: "Aviral Tripathi", href: "https://www.linkedin.com/in/aviral-tripathi-836763204/" },
  { group: "Elsewhere", label: "X", sub: "@AviralTrip2503", href: "https://x.com/AviralTrip2503" },
  { group: "Elsewhere", label: "LeetCode", sub: "aviraltrip", href: "https://leetcode.com/u/aviraltrip/" },
  { group: "Elsewhere", label: "Codeforces", sub: "aviraltrip", href: "https://codeforces.com/profile/aviraltrip" },
  { group: "Elsewhere", label: "Résumé", sub: "PDF", href: "/assets/Resume.pdf" },
];

export const CommandPalette = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const { scrollTo } = useLenis() || {};

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PALETTE_ITEMS;
    return PALETTE_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.sub && item.sub.toLowerCase().includes(q))
    );
  }, [query]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, idx) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, flatIndex: idx });
    });
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const selectItem = (item) => {
    onClose();
    if (item.target) {
      if (scrollTo) {
        scrollTo(item.target, { offset: -24 });
      } else {
        document.querySelector(item.target)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        selectItem(filtered[activeIndex]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.55)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-[36rem] max-h-[70vh] flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3">
          <Search size={16} className="shrink-0 text-[var(--ink-3)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, links..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-3)]">
            esc
          </kbd>
        </div>

        <div className="overflow-y-auto p-2" style={{ scrollbarWidth: "none" }}>
          {grouped.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--ink-3)]">
              No matching results.
            </p>
          ) : (
            grouped.map(([group, items]) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 text-xs font-medium text-[var(--ink-3)] lowercase">
                  {group}
                </div>
                {items.map((item) => {
                  const isActive = item.flatIndex === activeIndex;
                  return (
                    <button
                      key={`${group}-${item.label}`}
                      type="button"
                      onMouseEnter={() => setActiveIndex(item.flatIndex)}
                      onClick={() => selectItem(item)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        isActive
                          ? "bg-[var(--surface)] text-[var(--ink)]"
                          : "text-[var(--ink-2)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        {item.target ? (
                          <Hash size={14} className="shrink-0 text-[var(--ink-3)]" />
                        ) : (
                          <ArrowUpRight size={14} className="shrink-0 text-[var(--ink-3)]" />
                        )}
                        <span className="truncate font-medium">{item.label}</span>
                        {item.sub && (
                          <span className="hidden sm:inline truncate text-xs text-[var(--ink-3)]">
                            {item.sub}
                          </span>
                        )}
                      </span>
                      {isActive && (
                        <CornerDownLeft size={13} className="shrink-0 text-[var(--ink-3)]" />
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
