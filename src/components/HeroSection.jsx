import { Check, Copy } from "lucide-react";
import { ResumeButton } from "./ResumeButton";
import { EMAIL_ADDRESS, useCopyEmail } from "@/hooks/useCopyEmail";

export const HeroSection = () => {
  const { copied, copyEmail } = useCopyEmail();
  return (
    <section id="hero" className="scroll-mt-8">
      <div className="flex items-center gap-4">
        <div className="tile-lg">
          <img
            src="https://github.com/aviraltrip.png"
            alt="Aviral Tripathi"
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
        <div>
          <h1 className="home-name">Aviral Tripathi</h1>
          <p className="role">Full Stack &amp; AI Engineer</p>
        </div>
      </div>

      <div className="lede space-y-3">
        <p>
          I build modern web apps, multi-agent systems, and the tools around them. I enjoy working
          across full-stack engineering, LLM workflows, and contributing to open-source projects.
        </p>
        <p>
          <span className="inline-flex items-center gap-1.5">
            <a href={`mailto:${EMAIL_ADDRESS}`} className="inline-link">
              Email me
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? "Email copied" : "Copy email address"}
              title={copied ? "Copied!" : `Copy ${EMAIL_ADDRESS}`}
              className="inline-flex items-center justify-center rounded-md p-1.5 -m-1.5 text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
            >
              {copied ? (
                <Check size={13} style={{ color: "var(--success)" }} />
              ) : (
                <Copy size={13} />
              )}
            </button>
          </span>
          , or find me on{" "}
          <a
            href="https://github.com/aviraltrip"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            GitHub
          </a>
          ,{" "}
          <a
            href="https://www.linkedin.com/in/aviral-tripathi-836763204/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            LinkedIn
          </a>
          ,{" "}
          <a
            href="https://x.com/AviralTrip2503"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            X
          </a>
          ,{" "}
          <a
            href="https://codeforces.com/profile/aviraltrip"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            Codeforces
          </a>{" "}
          and{" "}
          <a
            href="https://leetcode.com/u/aviraltrip/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            LeetCode
          </a>
          . My <ResumeButton variant="inline" /> has the rest.
        </p>
      </div>
    </section>
  );
};
