import type { GymFacility } from '@/config/gym';

/** GymFacilityCard: a facility card following the reference slide styling. */
export default function GymFacilityCard({ facility }: { facility: GymFacility }) {
  return (
    <article className="fc-card">
      <div className="fc-photo">
        <img
          src={facility.image}
          alt={facility.imageAlt}
          width={facility.imageWidth}
          height={facility.imageHeight}
          loading="lazy"
        />
      </div>
      <div className="fc-info">
        <h3 className="m-text-6">{facility.name}</h3>
        <p className="m-text-4" style={{ color: "var(--color-6)" }}>
          {facility.description}
        </p>
      </div>
    </article>
  );
}
