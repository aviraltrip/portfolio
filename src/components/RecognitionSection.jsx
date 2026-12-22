const recognitions = [
  {
    id: "hack-karnataka",
    index: "01",
    title: "Hack Karnataka",
    award: "Track Winner",
    summary:
      "Track winner for HealthDesk, a hybrid telemedicine platform supporting live video consults and async audio care.",
  },
  {
    id: "medai-pleiades",
    index: "02",
    title: "MedAI Hackathon",
    award: "Pleiades '26 · Track Winner",
    summary:
      "Track winner for PulsePoint, an under-60s AI OPD triage system with 5-tier severity scoring.",
  },
  {
    id: "top10-finisher",
    index: "03",
    title: "QuantumArena 1.0 & Cepheus 2.0",
    award: "Top 10 Finisher",
    summary:
      "Placed in the top 10 across both competitive hackathons.",
  },
  {
    id: "leetcode",
    index: "04",
    title: "LeetCode",
    award: "350+ Problems Solved",
    summary:
      "Regular contest participant focused on data structures and algorithms.",
  },
];

export const RecognitionSection = () => {
  return (
    <section id="achievements" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>achievements
      </h2>

      <div className="rows rows-tight">
        {recognitions.map((item) => (
          <article key={item.id}>
            <div className="row">
              <div className="tile font-mono text-xs font-medium text-[var(--ink-3)]" aria-hidden="true">
                {item.index}
              </div>

              <div className="what">
                <span>{item.title}</span>
                <span className="what-sub"> · {item.award}</span>
              </div>
            </div>

            <p className="row-note">{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
