import GymContactDetails from '@/components/ui/GymContactDetails';
import MembershipEnquiryForm from '@/components/ui/MembershipEnquiryForm';
import type { GymConfig } from '@/config/gym';

/** contact: gym contact and membership enquiry section */
export default function Contact({ config }: { config: GymConfig }) {
  const whatsappUrl = `https://wa.me/${config.contact.whatsapp}`;

  return (
    <section id="contact" className="l-sec" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-slide m-slide">
        <div className="ct-run">
          <h2 className="ct-title m-text-3" id="contact-title">Contact Us</h2>
          <div className="ct-line" aria-hidden="true" />
        </div>
        <div className="ct-grid">
          <GymContactDetails config={config} />
          <div className="ct-whatsapp">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="m-btn-2">
              <span className="m-btn__label">Message on WhatsApp</span>
            </a>
          </div>
          <div className="ct-form-wrapper">
            <MembershipEnquiryForm config={config} />
          </div>
        </div>
      </div>
    </section>
  );
}
