import { ArrowUpRight, GitMerge } from "lucide-react";

const repositories = [
  {
    name: "byward",
    context: "MCP auth gateway · security",
    description:
      "OAuth 2.1 / OIDC authentication gateway for MCP servers in Go. Dropped upstream origin-scoped reporting and browser policy headers in the relay with test coverage.",
    count: "1 merged",
    merged: true,
    url: "https://github.com/byward-dev/byward/pulls?q=is%3Apr+author%3Aaviraltrip",
  },
  {
    name: "tlakit",
    context: "formal verification · CLI",
    description:
      "A formal-methods toolkit for TLA+ specifications. Added human-readable output formatting, CLI versioning, and POSIX shell fixes.",
    count: "6 merged",
    merged: true,
    url: "https://github.com/LUC-AI4FM/tlakit/pulls?q=is%3Apr+author%3Aaviraltrip",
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
    name: "falseFighter",
    context: "file integrity · Go tests",
    description:
      "File integrity monitoring in pure Go. Added table-driven unit tests covering Diff edge cases for created, deleted, and modified records.",
    count: "1 merged",
    merged: true,
    url: "https://github.com/msakhraoui/falseFighter/pulls?q=is%3Apr+author%3Aaviraltrip",
  },
];

export const OpenSourceSection = () => {
  return (
    <section id="open-source" className="block">
      <div className="flex items-baseline justify-between gap-4 mb-5">
        <h2 className="home-h !mb-0">
          <span className="tilde">~/</span>open-source
        </h2>
        <a
          href="https://github.com/pulls?q=is%3Apr+author%3Aaviraltrip+is%3Amerged"
          target="_blank"
          rel="noopener noreferrer"
          className="when inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
        >
          <span>15+ PRs merged</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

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
              <GitMerge size={16} strokeWidth={1.75} aria-hidden="true" />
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
