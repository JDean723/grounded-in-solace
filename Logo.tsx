'use client';

import { useState } from 'react';

export default function Logo({ imgClass, fbClass }: { imgClass: string; fbClass: string }) {
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <span className={fbClass}>
        Grounded <em>in Solace</em>
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={imgClass}
      src="/grounded-in-solace-logo.png"
      alt="Grounded in Solace"
      onError={() => setErr(true)}
    />
  );
}
