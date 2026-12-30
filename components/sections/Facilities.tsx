import GymFacilityCard from '@/components/ui/GymFacilityCard';
import type { GymConfig } from '@/config/gym';

/** facilities: gym facilities showcase using the reference card styling */
export default function Facilities({ config }: { config: GymConfig }) {
  return (
    <section id="facilities" className="l-sec" data-8b-section="facilities" aria-labelledby="facilities-title">
      <div className="fc-slide m-slide">
        <div className="fc-head">
          <h2 className="m-text-3" id="facilities-title" data-8b-motion="streak">Gym Facilities</h2>
          <p className="m-text-5">
            Train with free weights, resistance machines, cardio equipment, and open floor space at Fitness Factory in Sangvi, Pune.
          </p>
        </div>
        <div className="fc-grid" data-8b-items=":scope > .fc-card" data-8b-motion="rise" data-8b-enter="86%">
          {config.facilities.map(facility => (
            <GymFacilityCard key={facility.id} facility={facility} />
          ))}
        </div>
      </div>
    </section>
  );
}
