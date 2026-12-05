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
