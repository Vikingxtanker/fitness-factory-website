import type { CSSProperties } from 'react';
import type { GymConfig } from '@/config/gym';

/** hero: Fitness Factory gym opening — dark cover with gym photo, stepped headline, two CTAs */
export default function Hero({ config }: { config: GymConfig }) {
  return (
    <section id="hero" data-8b-section="hero" aria-labelledby="hero-title">
      <div className="hg-cover m-slide-2">
        <div className="hg-ground" aria-hidden="true" />
        <div className="hg-frame">
          <div className="hg-slide">
            <div className="hg-photo">
              <img
                src={config.gallery[0]?.src}
                alt={config.gallery[0]?.alt}
                width={config.gallery[0]?.width}
                height={config.gallery[0]?.height}
                fetchPriority="high"
                loading="eager"
              />
            </div>
            <div className="hg-ring" aria-hidden="true">
              <span className="hg-orb m-orb" />
            </div>
            <h1 className="hg-title m-text-2" id="hero-title">
              <span className="hg-line hg-line--1" style={{ '--len': "15" } as CSSProperties}>
                <span className="hg-line__in">{config.business.name}</span>
              </span>
              {" "}
              <span className="hg-line hg-line--2" style={{ '--len': "12" } as CSSProperties}>
                <span className="hg-line__in">{config.location.city}</span>
              </span>
            </h1>
            <div className="hg-meta">
              <p className="m-text-5">{config.business.tagline}</p>
              <div className="hg-actions">
                <a className="m-btn-2" href="#contact">
                  <span className="m-btn__label">Join Now</span>
                </a>
                {" "}
                <a className="m-link" href="#facilities">
                  Explore Facilities
                </a>
              </div>
            </div>
            <div className="hg-dim" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="hg-reveal m-slide-3">
        <h2 className="hg-title2 m-text-3" style={{ '--len': "34" } as CSSProperties} data-8b-motion="streak">
          Train at your gym in Sangvi, Pune.
        </h2>
        <span className="hg-orb2 m-orb" aria-hidden="true" />
        <div className="hg-cols">
          <p className="m-text">{config.business.description}</p>
          <p className="m-text">{config.location.fullAddress}</p>
          {" "}
          <a className="m-link" href="#contact">Join Now →</a>
        </div>
      </div>
    </section>
  );
}
