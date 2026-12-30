import TrainingServiceCard from '@/components/ui/TrainingServiceCard';
import type { GymConfig } from '@/config/gym';

/** training: gym training services showcase */
export default function Training({ config }: { config: GymConfig }) {
  return (
    <section id="training" className="l-sec" data-8b-section="training" aria-labelledby="training-title">
      <div className="pg-slide m-slide-3">
        <div className="pg-head">
          <h2 className="m-text-3" id="training-title" data-8b-motion="streak">Training &amp; Services</h2>
          <p className="m-text-5">
            From independent workouts to coached personal and group sessions, Fitness Factory offers training options for every routine.
          </p>
        </div>
        <div className="pg-grid" data-8b-items=":scope > .pg-card" data-8b-motion="rise" data-8b-enter="86%">
          {config.trainingServices.map(service => (
            <TrainingServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
