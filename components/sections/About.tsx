import type { CSSProperties } from 'react';
import type { GymConfig } from '@/config/gym';

/** about: Fitness Factory introduction — verified business information only */
export default function About({ config }: { config: GymConfig }) {
  return (
    <section id="about" className="l-sec" data-8b-section="about" aria-labelledby="about-title">
      <div className="ab-slide m-slide-3">
        <div className="ab-head">
          <h2 className="m-text-3" id="about-title" data-8b-motion="streak">About {config.business.name}</h2>
          <p className="m-text-5">{config.business.tagline}</p>
        </div>
        <div className="ab-body">
          <div className="ab-photo" data-8b-motion="focus" data-8b-enter="85%">
            <img
              src={config.gallery[1]?.src}
              alt={config.gallery[1]?.alt}
              width={config.gallery[1]?.width}
              height={config.gallery[1]?.height}
              loading="lazy"
            />
          </div>
          <div className="ab-text">
            <h3 className="m-text-6">{config.business.name} — {config.location.city}</h3>
            <p className="m-text">{config.business.description}</p>
            <p className="m-text">We are located at {config.location.fullAddress}.</p>
            <ul className="ab-facts" data-8b-items=":scope > li" data-8b-motion="rise" data-8b-enter="86%">
              <li>
                <strong className="m-text-6">Location</strong>
                <span className="m-text">{config.location.fullAddress}</span>
              </li>
              <li>
                <strong className="m-text-6">Phone</strong>
                <span className="m-text">{config.contact.phone}</span>
              </li>
              <li>
                <strong className="m-text-6">Facebook</strong>
                <span className="m-text">{config.social.facebook ?? "facebook.com/FitnessFactory"}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
