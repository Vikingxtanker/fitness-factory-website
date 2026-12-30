import type { GymFAQ } from '@/config/gym';

/** GymFAQ: gym FAQ using the reference details + rail pattern. */
export default function GymFAQ({ faqs }: { faqs: GymFAQ[] }) {
  return (
    <div className="fq-list" data-8b-items=":scope > details">
      {faqs.map(faq => (
        <details key={faq.id} className="fq-item">
          <summary className="m-text-6">{faq.question}</summary>
          <p className="m-text">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
