import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { CommandPalette } from "./CommandPalette";
import { useLenis } from "@/context/SmoothScrollContext";

const navItems = [
  { name: "experience", href: "#experience" },
  { name: "skills", href: "#skills" },
  { name: "projects", href: "#projects" },
  { name: "open-source", href: "#open-source" },
  { name: "contact", href: "#contact" },
];

export const Navbar = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { scrollTo } = useLenis() || {};

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    if (scrollTo) {
      scrollTo(href, { offset: -24 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="page-bar">
        <nav className="hidden sm:flex items-center gap-5 text-sm text-[var(--ink-3)]" aria-label="Section navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="hover:text-[var(--ink)] transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Search (Command+K)"
            title="Search (⌘K)"
            className="tile cursor-pointer hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
          >
            <Search size={16} />
          </button>
          <ThemeToggle />
        </div>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
};
