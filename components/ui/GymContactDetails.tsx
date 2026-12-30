import type { GymConfig } from '@/config/gym';

/** GymContactDetails: displays gym contact information. */
export default function GymContactDetails({ config }: { config: GymConfig }) {
  const whatsappUrl = `https://wa.me/${config.contact.whatsapp}`;

  return (
    <dl className="ct-info">
      <div>
        <dt className="m-text-4">Gym</dt>
        <dd className="m-text-6">{config.business.name}</dd>
      </div>
      <div>
        <dt className="m-text-4">Address</dt>
        <dd className="m-text">{config.location.fullAddress}</dd>
      </div>
      <div>
        <dt className="m-text-4">Phone</dt>
        <dd>
          <a href={`tel:${config.contact.phone.replace(/\s+/g, '')}`} className="m-link">
            {config.contact.phone}
          </a>
        </dd>
      </div>
      <div>
        <dt className="m-text-4">Facebook</dt>
        <dd>
          {config.social.facebook && (
            <a href={config.social.facebook} target="_blank" rel="noopener noreferrer" className="m-link">
              facebook.com/FitnessFactory
            </a>
          )}
        </dd>
      </div>
    </dl>
  );
}
