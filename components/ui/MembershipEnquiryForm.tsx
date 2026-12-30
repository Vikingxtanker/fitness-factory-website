'use client';

import { useState, type FormEvent } from 'react';
import type { GymConfig } from '@/config/gym';

/** MembershipEnquiryForm: frontend demo form — name, phone, membership duration, message. */
export default function MembershipEnquiryForm({ config }: { config: GymConfig }) {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;

    if (!name || !phone) {
      setStatus('error');
      return;
    }

    // Frontend demo only: nothing is sent anywhere.
    setStatus('success');
    form.reset();
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <form className="me-form" noValidate onSubmit={submit}>
      <div className="me-field">
        <label className="m-field">
          <span className="m-field__label">Full name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        {" "}
        <label className="m-field me-wide">
          <span className="m-field__label">Interested membership duration</span>
          <select name="duration">
            <option value="">Select a duration</option>
            {config.membershipPlans.map(plan => (
              <option key={plan.id} value={plan.id}>
                {plan.name} ({plan.duration})
              </option>
            ))}
          </select>
        </label>
        {" "}
        <label className="m-field me-wide">
          <span className="m-field__label">Message (optional)</span>
          <textarea name="message" rows={3} />
        </label>
      </div>
      <div className="me-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send Enquiry</span>
        </button>
        {" "}
        <p className="me-status m-text-4" role="status">
          {status === 'success' ? `Thanks! For a quick reply, call or WhatsApp Fitness Factory at ${config.contact.phone}.` : ''}
          {status === 'error' ? 'Please enter your name and phone number.' : ''}
        </p>
      </div>
    </form>
  );
}
