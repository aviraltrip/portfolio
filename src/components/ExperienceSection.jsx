import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const experiences = [
  {
    id: "nyrock",
    company: "NyRock",
    role: "Software Development Intern",
    url: "https://www.nyrock.co/",
    logo: "/nyrock-icon.png",
    location: "Remote",
    period: "Sep 2026 – Present",
    points: [
      "Built a bilingual (Kannada/English) multi-tenant government school platform with Next.js, TypeScript, Drizzle ORM, and Neon PostgreSQL.",
      "Implemented three-layer RBAC/ABAC access control, Karnataka CCE grading, audit logging, and statutory SATS/certificate generation.",
      "Developed the mobile-first homepage for The WOW Tower (Dubai) using Next.js 15, GSAP, Lenis, Zod lead-capture API, GTM, and JSON-LD SEO.",
      "Researched event venue and salon industries and delivered a tiered competitor feature analysis to the CEO.",
    ],
  },
  {
    id: "golfai",
    company: "GolfAI",
    role: "Software Testing & QA Intern",
    url: "https://www.golfai.in/",
    logo: "/golfai-icon.png",
    location: "IIT Delhi",
    period: "Jul 2026 – Aug 2026",
    points: [
      "Tested Club Admin, Starter, and Player portals manually and with Playwright across auth, permissions, and core business logic.",
      "Delivered a consolidated QA report on security, UX, and workflow reliability issues before release.",
    ],
  },
];

export const ExperienceSection = () => {
  const [openId, setOpenId] = useState("nyrock");

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>experience
      </h2>

      <div className="rows rows-tight">
        {experiences.map((exp) => {
          const hasPoints = exp.points.length > 0;
          const isOpen = openId === exp.id;

          return (
            <article key={exp.id}>
              <div className="row">
                <div className="tile tile-brand p-1.5">
                  <img
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    className="h-full w-full object-contain rounded-[6px]"
                  />
                </div>

                <div className="min-w-0">
                  <div className="what flex flex-wrap items-center gap-x-1.5">
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline underline-offset-4 decoration-[var(--line-strong)]"
                    >
                      <span>{exp.company}</span>
                      <ArrowUpRight size={13} className="text-[var(--ink-3)]" aria-hidden="true" />
                    </a>
                    <span className="what-sub inline-flex items-center gap-1">
                      <span>· {exp.role}</span>
                      {hasPoints && (
                        <button
                          type="button"
                          onClick={() => toggle(exp.id)}
                          aria-expanded={isOpen}
                          aria-label={`Toggle ${exp.company} details`}
                          className="inline-flex items-center justify-center rounded-md p-1.5 -my-1 text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer shrink-0"
                        >
                          <ChevronDown
                            size={15}
                            style={{
                              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                              transition: "transform 0.18s ease",
                            }}
                          />
                        </button>
                      )}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-3)] mt-0.5">{exp.location}</p>
                </div>

                <div className="when">{exp.period}</div>
              </div>

              {hasPoints && isOpen && (
                <ul className="exp-points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
