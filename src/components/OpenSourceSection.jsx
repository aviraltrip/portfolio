import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";

const contributions = [
  {
    title: "fix(core): reject registry URLs with embedded credentials",
    repo: "ujjwalv01/releaseproof",
    number: 223,
    status: "merged",
    url: "https://github.com/ujjwalv01/releaseproof/pull/223",
  },
  {
    title: "fix(state): revert context and delete snapshot on step cancellation",
    repo: "PicadoLabs/build-with-ai",
    number: 167,
    status: "merged",
    url: "https://github.com/PicadoLabs/build-with-ai/pull/167",
  },
  {
    title: "feat: add human-readable __str__ format for CheckResult and Trace (#61)",
    repo: "LUC-AI4FM/tlakit",
    number: 71,
    status: "merged",
    url: "https://github.com/LUC-AI4FM/tlakit/pull/71",
  },
  {
    title: "fix: add --version option to CLI",
    repo: "LUC-AI4FM/tlakit",
    number: 99,
    status: "merged",
    url: "https://github.com/LUC-AI4FM/tlakit/pull/99",
  },
  {
    title: "test(examples): add offline smoke test for run_demo.py (#136)",
    repo: "MarcoPorcellato/logseq-matryca-parser",
    number: 146,
    status: "merged",
    url: "https://github.com/MarcoPorcellato/logseq-matryca-parser/pull/146",
  },
  {
    title: "fix: simplify check.sh using POSIX shell parameter expansion",
    repo: "LUC-AI4FM/tlakit",
    number: 115,
    status: "merged",
    url: "https://github.com/LUC-AI4FM/tlakit/pull/115",
  },
  {
    title: "fix: normalize punctuation-delimited meaning initials",
    repo: "EricSpencer00/abbreviation-maker",
    number: 7,
    status: "open",
    url: "https://github.com/EricSpencer00/abbreviation-maker/pull/7",
  },
];

export const OpenSourceSection = () => {
  return (
    <section id="open-source" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>open-source
      </h2>

      <div className="rows rows-tight">
        {contributions.map((pr) => {
          const isMerged = pr.status === "merged";
          return (
            <a
              key={`${pr.repo}-${pr.number}`}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="row group"
            >
              <div className="tile group-hover:text-[var(--ink)]">
                {isMerged ? (
                  <GitMerge size={16} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <GitPullRequest size={16} strokeWidth={1.75} aria-hidden="true" />
                )}
              </div>

              <div className="min-w-0">
                <div className="what truncate group-hover:underline underline-offset-4 decoration-[var(--line-strong)]">
                  {pr.title}
                </div>
                <p className="text-sm text-[var(--ink-3)] mt-0.5">
                  {pr.repo} · #{pr.number}
                </p>
              </div>

              <div className="when inline-flex items-center gap-1.5">
                {isMerged && (
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: "var(--success)" }}
                    aria-hidden="true"
                  />
                )}
                <span>{pr.status}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
