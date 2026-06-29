'use client';

import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const r = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: 'newsletter', email }),
      });
      setStatus(r.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return <p className="form-status">Thank you. Something grounding will find its way to you.</p>;
  }

  return (
    <>
      <form className="f-form" onSubmit={submit}>
        <label htmlFor="nl" style={{ position: 'absolute', left: '-999px' }}>
          Email address
        </label>
        <input
          id="nl"
          type="email"
          required
          placeholder="Your email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn btn-bronze" type="submit">
          {status === 'sending' ? 'Sending' : 'Sign up'}
        </button>
      </form>
      {status === 'error' && (
        <p className="form-status">Please enter a valid email and try again.</p>
      )}
      <p style={{ fontSize: '12.5px', color: 'var(--taupe)', opacity: 0.8, margin: '12px 0 0' }}>
        Resources, reflections, and gentle notes from Grounded in Solace.
      </p>
    </>
  );
}
