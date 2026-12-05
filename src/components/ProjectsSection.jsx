import { ArrowUpRight } from "lucide-react";
import {
  ClashRoyaleLogo,
  CpCoachLogo,
  PulsePointLogo,
  ResQRouteLogo,
  UrlShortenerLogo,
} from "./ProjectLogos";

const projects = [
  {
    id: 1,
    title: "ResQRoute",
    description:
      "Real-time emergency coordination platform featuring AI-triaged distress messages, Dijkstra evacuation pathfinding, and Twilio dispatching.",
    tags: ["Next.js", "TypeScript", "AI Triage", "Twilio"],
    demoUrl: "https://res-q-route-psi.vercel.app/",
    githubUrl: "https://github.com/aviraltrip/ResQRoute",
    logo: ResQRouteLogo,
  },
  {
    id: 5,
    title: "Son of Aviral - CP Coach",
    description:
      "Multi-agent Codeforces coach that analyzes submission history to target weak tags, delivers spoiler-free 3-tier hints, and runs sandboxed judging with differential fuzzing.",
    tags: ["LangGraph", "Python", "Gemini", "Streamlit"],
    demoUrl: "https://son-of-aviral-cp-coach.streamlit.app/",
    githubUrl: "https://github.com/aviraltrip/Son-of-Aviral-CP-Coach",
    logo: CpCoachLogo,
  },
  {
    id: 2,
    title: "PulsePoint - AI Family Health Network",
    description:
      "Clinical triage system pairing LightGBM classifier with SHAP explanations, LoRA-tuned Llama 3.1, and medical RAG search guidelines.",
    tags: ["Python", "FastAPI", "LightGBM", "RAG"],
    demoUrl: "https://pulsepoint-zeta.vercel.app/",
    githubUrl: "https://github.com/aviraltrip/AIML-MedAI",
    logo: PulsePointLogo,
  },
  {
    id: 3,
    title: "Clash Royale ML Deck Predictor",
    description:
      "ML-powered deck analyzer predicting card win rates against live meta using an MLP classifier and Wilson cardswap recommendations.",
    tags: ["Python", "Scikit-Learn", "MLP"],
    demoUrl: "https://cr-analytics-five.vercel.app/",
    githubUrl: "https://github.com/aviraltrip/CR_ML_Analytics",
    logo: ClashRoyaleLogo,
  },
  {
    id: 4,
    title: "URL Shortener",
    description:
      "Production-oriented URL shortener built with Go and Fiber, using PostgreSQL for link metadata and Redis for caching, rate limiting, and click tracking.",
    tags: ["Go", "Fiber", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com/aviraltrip/URL-Shortener",
    logo: UrlShortenerLogo,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>projects
      </h2>

      <div className="rows">
        {projects.map((project) => {
          const Logo = project.logo;
          const primaryUrl = project.demoUrl || project.githubUrl;

          return (
            <article key={project.id}>
              <div className="row">
                <div className="tile p-1.5">
                  <Logo className="h-7 w-7" />
                </div>

                <div className="what flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4 decoration-[var(--line-strong)]"
                  >
                    {project.title}
                  </a>
                  <span className="inline-flex items-center gap-2 text-xs font-normal text-[var(--ink-3)]">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-[var(--ink)]"
                      >
                        live
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-[var(--ink)]"
                      >
                        code
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </span>
                </div>

                <div className="when">{project.tags.join(" · ")}</div>
              </div>

              <p className="row-note">{project.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};
