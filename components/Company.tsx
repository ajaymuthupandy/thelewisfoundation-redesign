'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { animate, motion, useMotionValue } from 'framer-motion';
import SplitTitle from './SplitTitle';
import { reel } from './content';

export default function Company() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  // Arrow buttons move the reel by most of a screen width, clamped to its ends.
  const step = (dir: 1 | -1) => {
    const v = viewport.current;
    const t = track.current;
    if (!v || !t) return;
    const min = Math.min(0, v.clientWidth - t.scrollWidth);
    const next = Math.max(min, Math.min(0, x.get() - dir * v.clientWidth * 0.7));
    animate(x, next, { type: 'spring', stiffness: 120, damping: 24 });
  };

  return (
    <section id="company" className="sec company">
      <div className="company__head">
        <SplitTitle text="National Youth Ballet Company" accent="Ballet" className="h-xl" />
        <div className="company__side" data-reveal>
          <p className="lead">Ballet, Jazz and Modern for stages, product launches, fashion shows, award ceremonies, films and ads.</p>
          <div className="company__ctrl">
            <a href="#contact" className="btn btn--pink">Book the company</a>
            <button className="arrow" aria-label="Previous photos" onClick={() => step(-1)}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
            <button className="arrow" aria-label="Next photos" onClick={() => step(1)}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
          </div>
        </div>
      </div>
      <div className="reel" ref={viewport}>
        <motion.div className="reel__track" ref={track} style={{ x }} drag="x" dragConstraints={viewport} dragElastic={0.08}>
          {reel.map((r, i) => (
            <figure key={r.src} className="reel__item curtain" data-reveal style={{ aspectRatio: `${r.w} / ${r.h}`, ['--d' as string]: i * 2 }}>
              <Image src={r.src} alt={r.alt} fill sizes="(min-width: 1024px) 70vw, 100vw" draggable={false} />
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
