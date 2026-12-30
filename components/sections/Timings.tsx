import OperatingHours from '@/components/ui/OperatingHours';
import type { GymConfig } from '@/config/gym';

/** timings: weekly schedule — seven day cards that run sideways as you scroll (scene:week) */
export default function Timings({ config }: { config: GymConfig }) {
  return (
    <section id="week" className="l-sec" data-8b-section="timings" aria-labelledby="timings-title">
      <div className="wk-stage">
        <div className="wk-head">
          <h2 className="m-text-3" id="timings-title" data-8b-motion="streak">Gym Timings</h2>
          <p className="m-text-5">
            Fitness Factory is open seven days a week in Sangvi, Pune. Call {config.contact.phone} for holiday hours.
          </p>
        </div>
        <div className="wk-view">
          <OperatingHours hours={config.operatingHours} />
        </div>
        {config.operatingHours.holidayInfo && (
          <p className="m-text-5 wk-holiday">{config.operatingHours.holidayInfo}</p>
        )}
        <div className="wk-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
