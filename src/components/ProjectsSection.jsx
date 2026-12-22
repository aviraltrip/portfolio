import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  ClashRoyaleLogo,
  CpCoachLogo,
  JobQueueLogo,
  PulsePointLogo,
  ResQRouteLogo,
  UrlShortenerLogo,
} from "./ProjectLogos";

const projects = [
  {
    id: 6,
    title: "Go Distributed Job Queue",
    description:
      "Asynchronous job queue with concurrent workers, at-least-once delivery, exponential backoff with jitter, replayable DLQ, and atomic Redis idempotency.",
    tags: ["Go", "Redis Streams", "Consumer Groups", "Docker Compose"],
    githubUrl: "https://github.com/aviraltrip/go-distributed-job-queue",
    logo: JobQueueLogo,
  },
  {
    id: 1,
    title: "ResQRoute",
    description:
      "Emergency coordination platform with Dijkstra evacuation routing, 90%+ multilingual speech-to-triage accuracy, and sub-3s Twilio SMS/voice dispatch.",
    tags: ["Next.js 15", "TypeScript", "Prisma", "Twilio"],
    demoUrl: "https://res-q-route-psi.vercel.app/",
    githubUrl: "https://github.com/aviraltrip/ResQRoute",
    image: "/projects/resqroute.webp",
    logo: ResQRouteLogo,
  },
  {
    id: 5,
    title: "Son of Aviral - CP Coach",
    description:
      "Multi-agent Codeforces coach that targets weak tags from your submission history, gives 3-tier hints, and verifies solutions in a sandbox.",
    tags: ["LangGraph", "Python", "Gemini", "Streamlit"],
    demoUrl: "https://son-of-aviral-cp-coach.streamlit.app/",
    githubUrl: "https://github.com/aviraltrip/Son-of-Aviral-CP-Coach",
    image: "/projects/cp-coach.webp",
    logo: CpCoachLogo,
  },
  {
    id: 2,
    title: "PulsePoint - AI Family Health Network",
    description:
      "6-stage clinical triage pipeline (91–93% accuracy) combining LightGBM with SHAP, WHO/MOHFW RAG, Llama 3.1 LoRA interviewing, and lab OCR.",
    tags: ["Python", "FastAPI", "LightGBM", "Llama 3.1 LoRA", "RAG"],
    demoUrl: "https://pulsepoint-zeta.vercel.app/",
    githubUrl: "https://github.com/aviraltrip/AIML-MedAI",
    image: "/projects/pulsepoint.webp",
    logo: PulsePointLogo,
  },
  {
    id: 3,
    title: "Clash Royale ML Deck Predictor",
    description:
      "Deck analyzer predicting card win rates against the live meta and recommending higher-synergy card swaps.",
    tags: ["Python", "Scikit-Learn", "MLP"],
    demoUrl: "https://cr-analytics-five.vercel.app/",
    githubUrl: "https://github.com/aviraltrip/CR_ML_Analytics",
    image: "/projects/clashroyale.webp",
    logo: ClashRoyaleLogo,
  },
  {
    id: 4,
    title: "URL Shortener",
    description:
      "High-throughput URL shortener with cached redirects, sliding-window rate limiting, and click analytics.",
    tags: ["Go", "Fiber", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com/aviraltrip/URL-Shortener",
    image: "/projects/url-shortener.webp",
    logo: UrlShortenerLogo,
  },
];

export const ProjectsSection = () => {
  const [openPreviewId, setOpenPreviewId] = useState(null);

  const togglePreview = (id) => {
    setOpenPreviewId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>projects
      </h2>

      <div className="rows">
        {projects.map((project) => {
          const Logo = project.logo;
          const primaryUrl = project.demoUrl || project.githubUrl;
          const isPreviewOpen = openPreviewId === project.id;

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
                        className="inline-flex items-center gap-0.5 py-1 -my-1 hover:text-[var(--ink)]"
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
                        className="inline-flex items-center gap-0.5 py-1 -my-1 hover:text-[var(--ink)]"
                      >
                        code
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                    {project.image && (
                      <button
                        type="button"
                        onClick={() => togglePreview(project.id)}
                        aria-expanded={isPreviewOpen}
                        className="inline-flex items-center gap-0.5 py-1 -my-1 hover:text-[var(--ink)] cursor-pointer"
                      >
                        <span>{isPreviewOpen ? "hide" : "preview"}</span>
                        <ChevronDown
                          size={12}
                          aria-hidden="true"
                          style={{
                            transform: isPreviewOpen ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.18s ease",
                          }}
                        />
                      </button>
                    )}
                  </span>
                </div>

                <div className="when">{project.tags.join(" · ")}</div>
              </div>

              <p className="row-note">{project.description}</p>

              {project.image && isPreviewOpen && (
                <div className="row-note mt-3">
                  <div className="max-w-xl overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface)]">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
