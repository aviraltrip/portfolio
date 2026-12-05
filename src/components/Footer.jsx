import { ArrowUp } from "lucide-react";
import { useLenis } from "@/context/SmoothScrollContext";
import { EMAIL_ADDRESS } from "@/hooks/useCopyEmail";

const footerLinks = [
  { label: "GitHub", href: "https://github.com/aviraltrip", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aviral-tripathi-836763204/", external: true },
  { label: "X", href: "https://x.com/AviralTrip2503", external: true },
  { label: "Résumé", href: "/assets/Resume.pdf", external: true },
  { label: "Codeforces", href: "https://codeforces.com/profile/aviraltrip", external: true },
  { label: "LeetCode", href: "https://leetcode.com/u/aviraltrip/", external: true },
  { label: "Email", href: `mailto:${EMAIL_ADDRESS}`, external: false },
];

export const Footer = () => {
  const { scrollTo } = useLenis() || {};

  const handleBackToTop = (e) => {
    e.preventDefault();
    if (scrollTo) {
      scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="foot">
      <div className="foot-inner">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8">
          <div className="max-w-[28rem]">
            <div className="text-base font-semibold text-[var(--ink)]">
              Aviral Tripathi
            </div>
            <p className="mt-1.5 text-sm text-[var(--ink-3)] leading-relaxed">
              Full-stack &amp; AI engineer building modern web apps, multi-agent systems, and open-source developer tools.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-[var(--ink-2)]">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="hover:text-[var(--ink)] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1 text-left hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <ArrowUp size={13} aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--line)] pt-5 text-xs text-[var(--ink-3)]">
          &copy; {new Date().getFullYear()} Aviral Tripathi
        </div>
      </div>
    </footer>
  );
};
