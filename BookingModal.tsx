'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const REASONS = [
  'Anxiety or stress',
  'Trauma',
  'Grief and loss',
  'Life transitions',
  'Relationships',
  'Burnout',
  'Still figuring it out',
];

const PICKS = [
  { who: 'Jenique Dean', desc: 'Trauma, identity, addiction recovery, and transformation' },
  { who: 'Antanet Roberts', desc: 'Life transitions, family and relationships, momentum' },
  { who: 'Help me choose', desc: 'Tell us a little, and we will match you thoughtfully' },
];

const STEPS = ['intro', '1', '2', '3'] as const;

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState(false);
  const [reasons, setReasons] = useState<string[]>([]);
  const [who, setWho] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailErr, setEmailErr] = useState(false);
  const [sending, setSending] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const openModal = useCallback((preWho?: string) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setDone(false);
    setCur(0);
    if (preWho) setWho(preWho);
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
    if (lastFocus.current) lastFocus.current.focus();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest('[data-book]');
      if (t) {
        e.preventDefault();
        openModal(t.getAttribute('data-who') || undefined);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [openModal]);

  useEffect(() => {
    document.body.classList.toggle('locked', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key === 'Tab' && cardRef.current) {
        const f = cardRef.current.querySelectorAll<HTMLElement>('button, [href], input, textarea');
        const vis = Array.from(f).filter((el) => el.offsetParent !== null);
        if (!vis.length) return;
        const first = vis[0];
        const last = vis[vis.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closeModal]);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => {
      const el = cardRef.current?.querySelector<HTMLElement>('.bk-step.show button, .bk-step.show input');
      (el || cardRef.current?.querySelector<HTMLElement>('.bk-close'))?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [open, cur, done]);

  const step = STEPS[cur];
  const next = () => setCur((c) => Math.min(c + 1, STEPS.length - 1));
  const back = () => setCur((c) => Math.max(c - 1, 0));
  const toggleReason = (r: string) =>
    setReasons((rs) => (rs.includes(r) ? rs.filter((x) => x !== r) : [...rs, r]));

  async function submit() {
    if (!email.includes('@')) {
      setEmailErr(true);
      return;
    }
    setSending(true);
    try {
      await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: 'consultation', reasons, therapist: who, name, email, message }),
      });
    } catch {
      // graceful: still confirm to the visitor
    }
    setSending(false);
    setDone(true);
  }

  return (
    <>
      <div className="book-bar" id="bookBar">
        <button className="btn btn-primary" data-book>
          Begin a consultation <span className="arr">&rarr;</span>
        </button>
      </div>

      <div
        className={'bk-scrim' + (open ? ' open' : '')}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bkTitle"
        aria-hidden={!open}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="bk" ref={cardRef}>
          <div className="bk-top">
            <div className="steps-dots" aria-hidden="true">
              {[0, 1, 2].map((d) => (
                <i key={d} className={done || d < cur ? 'on' : ''}></i>
              ))}
            </div>
            <button className="bk-close" onClick={closeModal}>
              Close
            </button>
          </div>

          {done ? (
            <div className="bk-step show">
              <div className="bk-success">
                <div className="bk-check">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#9A6A33" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </div>
                <h3 id="bkTitle">Thank you for trusting us.</h3>
                <p className="bk-sub" style={{ maxWidth: '42ch', margin: '10px auto 0' }}>
                  We have your note, and one of us will write to you within one business day to arrange a time. Nothing more is needed from you right now.
                </p>
                <p style={{ marginTop: '24px' }}>
                  <button className="btn btn-ghost" onClick={closeModal}>
                    Close
                  </button>
                </p>
              </div>
            </div>
          ) : (
            <>
              {step === 'intro' && (
                <div className="bk-step show">
                  <h3 id="bkTitle">Finding the right therapist matters.</h3>
                  <p className="bk-sub">
                    So we begin not with a calendar, but with you. A few quiet questions, and then we will show you how to schedule.
                  </p>
                  <div className="bk-nav">
                    <span></span>
                    <button className="btn btn-primary" onClick={next}>
                      Begin <span className="arr">&rarr;</span>
                    </button>
                  </div>
                </div>
              )}

              {step === '1' && (
                <div className="bk-step show">
                  <h3>What brings you here?</h3>
                  <p className="bk-sub">Choose anything that fits, or nothing at all. There are no wrong answers.</p>
                  <div className="chiprow">
                    {REASONS.map((r) => (
                      <button key={r} className="chip" aria-pressed={reasons.includes(r)} onClick={() => toggleReason(r)}>
                        {r}
                      </button>
                    ))}
                  </div>
                  <div className="bk-nav">
                    <span></span>
                    <button className="btn btn-primary" onClick={next}>
                      Continue <span className="arr">&rarr;</span>
                    </button>
                  </div>
                </div>
              )}

              {step === '2' && (
                <div className="bk-step show">
                  <h3>Who would you like to begin with?</h3>
                  <p className="bk-sub">Two clinicians, two distinct approaches. Choose whoever feels right, or let us help.</p>
                  <div className="pick">
                    {PICKS.map((p) => (
                      <button key={p.who} aria-pressed={who === p.who} onClick={() => setWho(p.who)}>
                        <span>
                          <span className="pk-name">{p.who}</span>
                          <span className="pk-desc">{p.desc}</span>
                        </span>
                        <span className="pk-go">&rarr;</span>
                      </button>
                    ))}
                  </div>
                  <div className="bk-nav">
                    <button className="bk-back" onClick={back}>
                      Back
                    </button>
                    <button className="btn btn-primary" onClick={next}>
                      Continue <span className="arr">&rarr;</span>
                    </button>
                  </div>
                </div>
              )}

              {step === '3' && (
                <div className="bk-step show">
                  <h3>Where can we reach you?</h3>
                  <p className="bk-sub">We will respond within one business day to find a time that feels right.</p>
                  <label htmlFor="bkName">Your name</label>
                  <input id="bkName" type="text" autoComplete="name" placeholder="First and last" value={name} onChange={(e) => setName(e.target.value)} />
                  <label htmlFor="bkEmail">Email</label>
                  <input
                    id="bkEmail"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailErr(false);
                    }}
                    style={emailErr ? { borderColor: 'var(--bronze)' } : undefined}
                  />
                  <label htmlFor="bkMsg">
                    Anything you would like us to know{' '}
                    <span style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--stone)' }}>(optional)</span>
                  </label>
                  <textarea id="bkMsg" placeholder="In your own words, and only if you wish." value={message} onChange={(e) => setMessage(e.target.value)} />
                  {emailErr && <p className="form-status">Please enter a valid email so we can reach you.</p>}
                  <div className="bk-nav">
                    <button className="bk-back" onClick={back}>
                      Back
                    </button>
                    <button className="btn btn-primary" onClick={submit} disabled={sending}>
                      {sending ? 'Sending' : 'Send my request'} <span className="arr">&rarr;</span>
                    </button>
                  </div>
                  <p className="bk-note">Your information stays private and is used only to reach you about care.</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
