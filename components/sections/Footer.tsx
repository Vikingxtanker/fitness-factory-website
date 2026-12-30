import type { CSSProperties } from 'react';
import type { GymConfig } from '@/config/gym';

/** footer: Fitness Factory branding, links, contact, social, copyright */
export default function Footer({ config }: { config: GymConfig }) {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-slide m-slide-2">
        <p className="ft-word m-text-2" style={{ '--len': "15" } as CSSProperties} data-8b-motion="streak" data-from="left">
          {config.business.name}
        </p>
        <div className="ft-cols">
          <p className="m-text">
            {config.business.tagline}. {config.location.fullAddress}.
          </p>
          <nav aria-label="Footer">
            <ul data-8b-items=":scope > li">
              <li><a className="m-link" href="#about">About Us</a></li>
              <li><a className="m-link" href="#facilities">Facilities</a></li>
              <li><a className="m-link" href="#training">Training</a></li>
              <li><a className="m-link" href="#membership">Membership</a></li>
              <li><a className="m-link" href="#week">Timings</a></li>
              <li><a className="m-link" href="#contact">Contact</a></li>
            </ul>
          </nav>
          <ul data-8b-items=":scope > li">
            <li>
              <a href={`tel:${config.contact.phone.replace(/\s+/g, '')}`} className="m-link">{config.contact.phone}</a>
            </li>
            <li>
              {config.social.facebook && (
                <a href={config.social.facebook} target="_blank" rel="noopener noreferrer" className="m-link">Facebook</a>
              )}
            </li>
          </ul>
          <p className="ft-legal m-text-4">© 2026 {config.business.name}, {config.location.city}</p>
        </div>
      </div>
    </footer>
  );
}
