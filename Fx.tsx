'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Fx() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prog = document.getElementById('progress');
    const bar = document.getElementById('bookBar');
    let ticking = false;

    const onScroll = () => {
      const h = document.documentElement;
      const y = h.scrollTop || 0;
      const max = h.scrollHeight - h.clientHeight;
      if (prog) prog.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
      if (bar) bar.classList.toggle('show', y > 760);
      ticking = false;
    };
    const handler = () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    onScroll();

    let io: IntersectionObserver | undefined;
    const targets = document.querySelectorAll('.reveal, .mask, .img-reveal');
    if ('IntersectionObserver' in window && !reduce) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
      );
      targets.forEach((t) => io?.observe(t));
    } else {
      targets.forEach((t) => t.classList.add('in'));
    }

    return () => {
      window.removeEventListener('scroll', handler);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
