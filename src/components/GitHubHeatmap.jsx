import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const GITHUB_USERNAME = "aviraltrip";
const CONTRIBUTIONS_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LEVEL_COLORS = [
  "var(--gh-0)",
  "var(--gh-1)",
  "var(--gh-2)",
  "var(--gh-3)",
  "var(--gh-4)",
];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function buildWeeks(contributions) {
  if (!contributions.length) return { weeks: [], monthLabels: [] };

  const [y, m, d] = contributions[0].date.split("-").map(Number);
  const startDay = new Date(y, m - 1, d).getDay();

  const padded = [
    ...Array.from({ length: startDay }, () => null),
    ...contributions,
  ];

  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }

  const monthLabels = [];
  let lastMonth = -1;
  let lastLabelCol = -3;

  weeks.forEach((week, colIdx) => {
    const firstValid = week.find(Boolean);
    if (!firstValid) return;
    const monthIdx = Number(firstValid.date.split("-")[1]) - 1;
    if (monthIdx !== lastMonth) {
      if (colIdx - lastLabelCol >= 3) {
        monthLabels.push({ colIdx, label: MONTHS[monthIdx] });
        lastLabelCol = colIdx;
      }
      lastMonth = monthIdx;
    }
  });

  return { weeks, monthLabels };
}

export const GitHubHeatmap = () => {
  const [contributions, setContributions] = useState([]);
  const [total, setTotal] = useState(null);
  const [status, setStatus] = useState("loading");
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(CONTRIBUTIONS_API, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setContributions(Array.isArray(data.contributions) ? data.contributions : []);
        setTotal(typeof data?.total?.lastYear === "number" ? data.total.lastYear : null);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, []);

  const { weeks, monthLabels } = useMemo(
    () => buildWeeks(contributions),
    [contributions],
  );

  const monthByCol = useMemo(() => {
    const map = new Map();
    monthLabels.forEach(({ colIdx, label }) => map.set(colIdx, label));
    return map;
  }, [monthLabels]);

  return (
    <section aria-label="GitHub contribution heatmap" className="mt-8">
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)]/50 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[var(--ink-2)]">
            {status === "ready" && total !== null
              ? `${total.toLocaleString()} contributions in the last year`
              : status === "error"
                ? "GitHub contributions unavailable"
                : "Loading GitHub contributions…"}
          </span>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[var(--ink-3)] hover:text-[var(--ink)] transition-colors"
          >
            <span>@{GITHUB_USERNAME}</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>

        {status === "error" ? (
          <p className="py-4 text-xs text-[var(--ink-3)]">
            Could not load live contribution data right now. View activity directly on{" "}
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              GitHub
            </a>
            .
          </p>
        ) : (
          <div className="overflow-x-auto pb-1">
            <div className="inline-block min-w-max">
              {/* Month labels */}
              <div
                className="mb-1.5 grid gap-[3px] text-[10px] leading-none text-[var(--ink-3)] font-mono"
                style={{
                  gridTemplateColumns: `repeat(${weeks.length || 53}, 11px)`,
                }}
              >
                {(weeks.length ? weeks : Array.from({ length: 53 })).map((_, colIdx) => (
                  <span key={colIdx} className="whitespace-nowrap">
                    {monthByCol.get(colIdx) ?? ""}
                  </span>
                ))}
              </div>

              {/* 53-week x 7-day grid */}
              <div
                className="grid grid-flow-col grid-rows-7 gap-[3px]"
                onMouseLeave={() => setHovered(null)}
              >
                {status === "loading"
                  ? Array.from({ length: 53 * 7 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-[11px] w-[11px] rounded-[2px] bg-[var(--line)] animate-pulse"
                      />
                    ))
                  : weeks.flatMap((week, colIdx) =>
                      week.map((day, rowIdx) => {
                        if (!day) {
                          return (
                            <div
                              key={`${colIdx}-${rowIdx}`}
                              className="h-[11px] w-[11px]"
                              aria-hidden="true"
                            />
                          );
                        }

                        const level = Math.min(Math.max(day.level ?? 0, 0), 4);
                        const label = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`;

                        return (
                          <div
                            key={day.date}
                            title={label}
                            aria-label={label}
                            onMouseEnter={() => setHovered(day)}
                            className="h-[11px] w-[11px] rounded-[2px] transition-transform duration-100 hover:scale-125"
                            style={{
                              backgroundColor: LEVEL_COLORS[level],
                              boxShadow:
                                level === 0
                                  ? "inset 0 0 0 1px rgba(128, 128, 128, 0.12)"
                                  : undefined,
                            }}
                          />
                        );
                      }),
                    )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-3)]">
          <span className="font-mono min-h-[1rem]">
            {hovered
              ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${formatDate(hovered.date)}`
              : "Hover a square to inspect"}
          </span>

          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="mr-1">Less</span>
            {LEVEL_COLORS.map((color, idx) => (
              <span
                key={idx}
                className="inline-block h-[10px] w-[10px] rounded-[2px]"
                style={{
                  backgroundColor: color,
                  boxShadow:
                    idx === 0
                      ? "inset 0 0 0 1px rgba(128, 128, 128, 0.12)"
                      : undefined,
                }}
              />
            ))}
            <span className="ml-1">More</span>
          </div>
        </div>
      </div>
    </section>
  );
};
