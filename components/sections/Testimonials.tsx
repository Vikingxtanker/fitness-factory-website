import type { GymConfig } from '@/config/gym';

/** testimonials: member quotes */
export default function Testimonials({ config }: { config: GymConfig }) {
  return (
    <section id="testimonials" className="l-sec" data-8b-section="testimonials" aria-labelledby="testimonials-title">
      <div className="st-slide m-slide-3">
        <h2 className="st-label m-text-6" id="testimonials-title">Member Experience</h2>
        <div className="st-main">
          {config.testimonials.map(t => (
            <figure key={t.id} className="st-main-item">
              <blockquote data-8b-motion="streak" data-from="left">
                <p className="m-text-7">{t.quote}</p>
              </blockquote>
              <figcaption className="m-text-4">{t.name} · {t.role ?? "Member"}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
