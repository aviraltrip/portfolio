import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";

const repositories = [
  {
    name: "tlakit",
    context: "formal verification · CLI",
    description:
      "A formal-methods toolkit for TLA+ specifications. Added human-readable output formatting, CLI versioning, and POSIX shell fixes.",
    count: "3 merged",
    merged: true,
    url: "https://github.com/LUC-AI4FM/tlakit/pulls?q=is%3Apr+author%3Aaviraltrip",
  },
  {
    name: "releaseproof",
    context: "supply chain · core",
    description:
      "Release verification and provenance tool. Hardened core registry URL parsing to reject embedded credentials.",
    count: "1 merged",
    merged: true,
    url: "https://github.com/ujjwalv01/releaseproof/pulls?q=is%3Apr+author%3Aaviraltrip",
  },
  {
    name: "build-with-ai",
    context: "AI workflows · state",
    description:
      "AI-assisted application builder. Fixed workflow state handling to revert context and clean up snapshots on step cancellation.",
    count: "1 merged",
    merged: true,
    url: "https://github.com/PicadoLabs/build-with-ai/pulls?q=is%3Apr+author%3Aaviraltrip",
  },
  {
    name: "logseq-matryca-parser",
    context: "knowledge graph · tests",
    description:
      "Parser for Logseq graphs and structured notes. Added an offline smoke test suite for the demo runner.",
    count: "1 merged",
    merged: true,
    url: "https://github.com/MarcoPorcellato/logseq-matryca-parser/pulls?q=is%3Apr+author%3Aaviraltrip",
  },
  {
    name: "abbreviation-maker",
    context: "text tooling",
    description:
      "Utility for generating and matching abbreviations. Normalized punctuation-delimited meaning initials.",
    count: "1 open",
    merged: false,
    url: "https://github.com/EricSpencer00/abbreviation-maker/pulls?q=is%3Apr+author%3Aaviraltrip",
  },
];

export const OpenSourceSection = () => {
  return (
    <section id="open-source" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>open-source
      </h2>

      <div className="rows">
        {repositories.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="row group !items-start"
          >
            <div className="tile group-hover:text-[var(--ink)]">
              {repo.merged ? (
                <GitMerge size={16} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <GitPullRequest size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
            </div>

            <div className="min-w-0">
              <div className="what group-hover:underline underline-offset-4 decoration-[var(--line-strong)]">
                <span>{repo.name}</span>
                <span className="what-sub"> · {repo.context}</span>
              </div>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--ink-2)]">
                {repo.description}
              </p>
            </div>

            <div className="when inline-flex items-center gap-1 pt-0.5">
              <span>{repo.count}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
