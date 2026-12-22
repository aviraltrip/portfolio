import { Cpu, Layout, Server, Wrench } from "lucide-react";

const skillGroups = [
  {
    id: "backend",
    title: "Backend & Databases",
    icon: Server,
    items: [
      "Go",
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Gorilla Mux",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Prisma",
    ],
  },
  {
    id: "ai-ml",
    title: "AI & ML",
    icon: Cpu,
    items: [
      "RAG",
      "LangGraph",
      "Gemini",
      "OpenRouter",
      "LightGBM",
      "LoRA Fine-tuning",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: Layout,
    items: ["TypeScript", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    id: "tools",
    title: "Languages & Tools",
    icon: Wrench,
    items: [
      "C",
      "C++",
      "SQL",
      "Git",
      "GitHub",
      "Docker",
      "Playwright",
      "Postman",
      "Vercel",
      "Hugging Face Spaces",
    ],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>skills
      </h2>

      <div className="rows rows-tight">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.id}>
              <div className="row">
                <div className="tile">
                  <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                </div>

                <div className="what">{group.title}</div>

                <div className="when">{group.items.length} tools</div>
              </div>

              <div className="row-note flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2.5 py-0.5 text-xs text-[var(--ink-2)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;
