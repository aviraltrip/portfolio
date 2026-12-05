import { ThemeToggle } from "./ThemeToggle";
import { useLenis } from "@/context/SmoothScrollContext";

const navItems = [
  { name: "experience", href: "#experience" },
  { name: "skills", href: "#skills" },
  { name: "projects", href: "#projects" },
  { name: "open-source", href: "#open-source" },
  { name: "achievements", href: "#achievements" },
  { name: "contact", href: "#contact" },
];

export const Navbar = () => {
  const { scrollTo } = useLenis() || {};

  const handleNavClick = (e, href) => {
    e.preventDefault();
    if (scrollTo) {
      scrollTo(href, { offset: -24 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="page-bar">
      <nav
        className="hidden sm:flex items-center gap-5 text-sm text-[var(--ink-3)]"
        aria-label="Section navigation"
      >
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

      <div className="ml-auto flex items-center">
        <ThemeToggle />
      </div>
    </header>
  );
};
