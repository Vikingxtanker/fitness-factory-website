import MembershipPlanCard from '@/components/ui/MembershipPlanCard';
import type { GymConfig } from '@/config/gym';

/** membership: gym membership plans showcase */
export default function Membership({ config }: { config: GymConfig }) {
  return (
    <section id="membership" className="l-sec" data-8b-section="membership" aria-labelledby="membership-title">
      <div className="mb-slide m-slide">
        <div className="mb-head">
          <h2 className="m-text-3" id="membership-title" data-8b-motion="streak">Membership Plans</h2>
          <p className="m-text-5">
            Plans from ₹999 per month, with monthly, quarterly, half-yearly, and annual options to suit your training routine.
          </p>
        </div>
        <div className="mb-plans" data-8b-items=":scope > .mb-plan" data-8b-motion="rise" data-8b-enter="86%">
          {config.membershipPlans.map(plan => (
            <MembershipPlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
