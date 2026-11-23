'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const QUOTE = "To be Asia's best ballet school and ballet company";

export default function Vision() {
  const ref = useRef<HTMLElement>(null);

  // Words brighten one after another as the section scrolls through the screen. No pinning.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.lit__w',
          { opacity: 0.16 },
          { opacity: 1, stagger: 0.12, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 20%', scrub: true } },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section id="vision" ref={ref} className="sec vision">
      <div className="vision__img curtain" data-reveal data-parallax>
        <Image src="/media/aradhana.jpg" alt="Dancer in a pink tutu under stage lights" fill sizes="(min-width: 1024px) 40vw, 100vw" />
      </div>
      <div className="vision__text">
        <blockquote className="lit" aria-label={QUOTE}>
          {QUOTE.split(' ').map((w, i) => (
            <span key={i} className={`lit__w ${w === 'ballet' && i > 5 ? 'is-accent' : ''}`} aria-hidden="true">
              {w}{' '}
            </span>
          ))}
        </blockquote>
        <div className="vision__row" data-reveal>
          <Image src="/media/istd-logo-white.png" alt="ISTD registered member" width={1600} height={729} className="vision__istd" />
          <p>
            Bringing classical ballet to the forefront in India, taught, learned and performed to the standard of the art form&apos;s home countries.
          </p>
        </div>
      </div>
    </section>
  );
}
