'use client';

import { useEffect, useState } from 'react';

const SLIDES = [
  'For the first time, I felt like someone actually understood what I was carrying.',
  'I came in overwhelmed and left with language for what I was feeling, and a way forward.',
  'It never felt clinical. It felt human, and it felt safe.',
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % SLIDES.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <>
      <div
        className="tcar reveal d1"
        style={{ marginTop: '34px' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {SLIDES.map((q, idx) => (
          <div key={idx} className={'tslide' + (idx === i ? ' active' : '')}>
            <blockquote>{q}</blockquote>
            <div className="who">Client reflection</div>
          </div>
        ))}
      </div>
      <div className="tdots" role="tablist" aria-label="Choose a reflection">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            className={idx === i ? 'on' : ''}
            aria-label={`Reflection ${idx + 1}`}
            onClick={() => setI(idx)}
          ></button>
        ))}
      </div>
      <p className="tnote">
        Sample reflections shown. These will be replaced with real, consented client words.
      </p>
    </>
  );
}
