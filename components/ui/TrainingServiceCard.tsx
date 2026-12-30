import type { TrainingService } from '@/config/gym';

/** TrainingServiceCard: a training service card with a photo header. */
export default function TrainingServiceCard({ service }: { service: TrainingService }) {
  return (
    <article className="pg-card">
      <div className="pg-photo">
        <img
          src={service.image}
          alt={service.imageAlt}
          width={300}
          height={200}
          loading="lazy"
        />
      </div>
      <div className="pg-info">
        <h3 className="m-text-6">{service.name}</h3>
        <p className="m-text-4" style={{ color: "var(--color-6)" }}>
          {service.description}
        </p>
        <ul className="pg-features">
          {service.features.map(feature => (
            <li key={feature} className="m-text-4">{feature}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
