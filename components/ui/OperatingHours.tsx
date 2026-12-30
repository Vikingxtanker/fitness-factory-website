import type { GymOperatingHours } from '@/config/gym';

/** OperatingHours: seven day schedule cards using the reference week-card UI. */
export default function OperatingHours({ hours }: { hours: GymOperatingHours }) {
  return (
    <ol className="wk-track" data-8b-items=":scope > li" data-8b-fixed="7">
      {hours.weekly.map(hour => (
        <li key={hour.day} className="wk-day m-slide">
          <h3 className="m-text-6">{hour.day}</h3>
          <p className="m-text-5">{hour.closed ? "Closed" : `${hour.open} – ${hour.close}`}</p>
          <p className="m-text wk-time">{hour.focus}</p>
          <p className="m-text">{hour.note}</p>
          <div className="wk-photo">
            <img
              src={hour.photo}
              alt={hour.photoAlt}
              width={hour.photoWidth}
              height={hour.photoHeight}
              loading="lazy"
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
