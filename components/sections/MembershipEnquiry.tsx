'use client';

import { useState, type FormEvent } from 'react';

/** membership enquiry: frontend demo form — name, phone, interested service, optional message (no backend) */
export default function MembershipEnquiry() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const SERVICES = [
    'General Fitness',
    'Strength Training',
    'Cardio',
    'Weight Loss',
    'Muscle Gain',
    'Other',
  ];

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
    <section id="enquiry" className="l-sec" data-8b-section="enquiry" aria-labelledby="enquiry-title">
      <div className="me-slide m-slide-2">
        <div className="me-head">
          <h2 className="m-text-3" id="enquiry-title" data-8b-motion="streak">Membership Enquiry</h2>
          <p className="m-text-5">Interested in joining Fitness Factory? Send us your details and we'll get in touch.</p>
        </div>
        <div className="me-grid">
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
                <span className="m-field__label">Interested service</span>
                <select name="service">
                  <option value="">Select a service</option>
                  {SERVICES.map(s => (
                    <option key={s} value={s}>{s}</option>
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
                {status === 'success' ? 'Demo: enquiry received. This is a frontend demonstration — no message has been sent.' : ''}
                {status === 'error' ? 'Please enter your name and phone number.' : ''}
              </p>
            </div>
          </form>
          <div className="me-note">
            <p className="m-text">Fitness Factory · Sangvi, Pune</p>
            <p className="m-text">Moraya Park, Navale Heights, 4th floor, 60 feet road, Gangarde Nagar Lane No. 1</p>
            <p className="m-text">Phone: <a href="tel:+917385128199" className="m-link">+91 73851 28199</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
