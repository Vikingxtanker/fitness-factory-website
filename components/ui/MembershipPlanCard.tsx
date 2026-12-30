import type { MembershipPlan } from '@/config/gym';

/** MembershipPlanCard: a membership plan card with visual price badge. */
export default function MembershipPlanCard({ plan }: { plan: MembershipPlan }) {
  return (
    <article className="mb-plan">
      <div className="mb-plan__head">
        <h3 className="m-text-6">{plan.name}</h3>
        {plan.featured && <span className="m-badge">Popular</span>}
      </div>
      <p className="mb-price">
        <strong className="m-text-3">{plan.price}</strong>
        <span className="m-text-4">/ {plan.duration}</span>
      </p>
      <p className="mb-for m-text">{plan.description}</p>
      <ul className="mb-inc">
        {plan.benefits.map(benefit => (
          <li key={benefit} className="m-text">
            {benefit}
          </li>
        ))}
      </ul>
      <a className="m-btn" href="#contact">
        <span className="m-btn__label">Enquire Now</span>
      </a>
    </article>
  );
}
