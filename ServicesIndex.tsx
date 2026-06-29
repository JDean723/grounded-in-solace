'use client';

import { useState } from 'react';

const SERVICES = [
  { name: 'Trauma and EMDR', ph: 'forest', desc: 'Let the past stop running the present, gently and at your pace.' },
  { name: 'Anxiety and stress', ph: '', desc: 'Quiet the noise and find steadier ground in a demanding life.' },
  { name: 'Life transitions', ph: 'warm', desc: 'Move through change and new chapters with steady support.' },
  { name: 'Grief and loss', ph: 'linen', desc: 'There is no timeline for healing. We walk with you, unhurried.' },
  { name: 'Identity and culture', ph: 'noir', desc: 'Culturally attuned care where you are fully seen, never asked to shrink.' },
  { name: 'Family and relationships', ph: 'warm', desc: 'Reconnect and feel understood by the people who matter most.' },
  { name: 'Addiction and recovery', ph: 'forest', desc: 'Specialized, compassionate support for the road back to yourself.' },
];

export default function ServicesIndex() {
  const [active, setActive] = useState(0);
  return (
    <div className="svc-index">
      <div className="svc-rows">
        {SERVICES.map((s, i) => (
          <button
            key={s.name}
            className={'svc-row' + (i === active ? ' active' : '')}
            data-book
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="idx">{String(i + 1).padStart(2, '0')}</span>
            <span className="name">{s.name}</span>
            <span className="arr" aria-hidden="true">&rarr;</span>
          </button>
        ))}
      </div>
      <div className="svc-preview reveal d2" aria-hidden="true">
        {SERVICES.map((s, i) => (
          <div key={s.name} className={'pv' + (i === active ? ' on' : '')}>
            <div className={'ph' + (s.ph ? ' ' + s.ph : '')}></div>
            <div className="svc-cap">
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
