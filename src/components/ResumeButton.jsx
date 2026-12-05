import { cn } from "@/lib/utils";

const RESUME_PATH = "/assets/Resume.pdf";

export const ResumeButton = ({ variant = "pill", className, children }) => {
  if (variant === "inline") {
    return (
      <a
        href={RESUME_PATH}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("inline-link", className)}
      >
        {children || "résumé"}
      </a>
    );
  }

  return (
    <a
      href={RESUME_PATH}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "status-pill hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors",
        className
      )}
    >
      {children || "Résumé ↗"}
    </a>
  );
};
