/** programs: data-driven service cards — editable, placeholder-ready (animation: scene:programs) */

const PROGRAMS = [
  {
    id: 'general-fitness',
    label: 'General Fitness',
    note: 'Placeholder — replace with verified program',
  },
  {
    id: 'strength-training',
    label: 'Strength Training',
    note: 'Placeholder — replace with verified program',
  },
  {
    id: 'cardio',
    label: 'Cardio',
    note: 'Placeholder — replace with verified program',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="l-sec" data-8b-section="programs" aria-labelledby="programs-title">
      <div className="pg-slide m-slide-3">
        <div className="pg-head">
          <h2 className="m-text-3" id="programs-title" data-8b-motion="streak">Programs &amp; Services</h2>
          <p className="m-text-5">Training programmes for general fitness, strength, cardio, and conditioning.</p>
        </div>
        <div className="pg-grid" data-8b-items=":scope > .pg-card" data-8b-motion="rise" data-8b-enter="86%">
          {PROGRAMS.map(program => (
            <article key={program.id} className="pg-card">
              <div className="pg-info">
                <h3 className="m-text-6">{program.label}</h3>
                <p className="m-text-4" style={{ color: "var(--color-6)" }}>{program.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
