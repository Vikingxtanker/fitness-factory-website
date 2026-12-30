import GymFAQ from '@/components/ui/GymFAQ';
import type { GymConfig } from '@/config/gym';

/** faq: gym-specific questions and answers using the reference FAQ pattern */
export default function Faq({ config }: { config: GymConfig }) {
  return (
    <section id="faq" className="l-sec" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-slide m-slide-3">
        <div className="fq-head">
          <h2 className="m-text-3" id="faq-title">Frequently Asked Questions</h2>
          <p className="m-text">
            Still have questions? Contact Fitness Factory at {config.contact.phone} or visit our Facebook page.
          </p>
        </div>
        <div className="fq-body">
          <div className="fq-rail" aria-hidden="true">
            <span className="fq-ball m-orb" />
          </div>
          <GymFAQ faqs={config.faqs} />
        </div>
      </div>
    </section>
  );
}
