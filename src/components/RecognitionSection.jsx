import { Trophy } from "lucide-react";

const recognitions = [
  {
    id: "hack-karnataka",
    title: "Hack Karnataka",
    award: "Winner",
    summary:
      "Built HealthDesk: a hybrid telemedicine platform for live Jitsi/STOMP consultations and async audio care, combining Next.js, Express/MongoDB, AssemblyAI, and FastAPI RAG/ML.",
  },
  {
    id: "medai-pleiades",
    title: "MedAI Hackathon",
    award: "Pleiades '26 · Winner",
    summary:
      "Built PulsePoint (team Merge Conflict): AI OPD symptom triage analyzing vitals, voice, and lab reports under 60s with a 5-tier LightGBM severity score and RAG-grounded referrals.",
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
              <div className="tile">
                <Trophy size={16} strokeWidth={1.75} aria-hidden="true" />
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
