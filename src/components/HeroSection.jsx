import { ArrowRight, Check, Copy } from "lucide-react";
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
          Full-stack &amp; AI developer building modern web apps, multi-agent systems, and
          open-source developer tools. I work across frontend, backend, and LLM workflows with
          Next.js, React, Python, Go, FastAPI, LangChain, PostgreSQL, and Redis.
        </p>
        <p>
          Find me on{" "}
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
          </a>
          , and{" "}
          <a
            href="https://leetcode.com/u/aviraltrip/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            LeetCode
          </a>
          , or read my <ResumeButton variant="inline" />.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <a href={`mailto:${EMAIL_ADDRESS}`} className="cta-pill">
          <span>Email me</span>
          <ArrowRight size={14} />
        </a>

        <button
          type="button"
          onClick={copyEmail}
          aria-label={copied ? "Email copied" : "Copy email address"}
          title={copied ? "Copied!" : `Copy ${EMAIL_ADDRESS}`}
          className="tile cursor-pointer hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
        >
          {copied ? (
            <Check size={15} style={{ color: "var(--success)" }} />
          ) : (
            <Copy size={15} />
          )}
        </button>

        <span className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>Open to work · India</span>
        </span>
      </div>
    </section>
  );
};
