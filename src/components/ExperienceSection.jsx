import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    id: "nyrock",
    company: "NyRock",
    role: "Software Development Intern",
    url: "https://www.nyrock.co/",
    logo: "/nyrock-icon.png",
    location: "Remote",
    period: "sep 2026 – present",
  },
  {
    id: "golfai",
    company: "GolfAI",
    role: "Software Testing & QA",
    url: "https://www.golfai.in/",
    logo: "/golfai-icon.png",
    location: "IIT Delhi",
    period: "jul 2026 – aug 2026",
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>experience
      </h2>

      <div className="rows rows-tight">
        {experiences.map((exp) => (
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
                <div className="what">
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4 decoration-[var(--line-strong)]"
                  >
                    <span>{exp.company}</span>
                    <ArrowUpRight size={13} className="text-[var(--ink-3)]" aria-hidden="true" />
                  </a>
                  <span className="what-sub"> · {exp.role}</span>
                </div>
                <p className="text-sm text-[var(--ink-3)] mt-0.5">{exp.location}</p>
              </div>

              <div className="when lowercase">{exp.period}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
