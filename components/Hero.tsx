'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import SplitTitle from './SplitTitle';
import { heroSlides } from './content';

const DURATION = 6500;

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % heroSlides.length), DURATION);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section id="home" className="hero" aria-label="Welcome">
      <div className="hero__stage" data-parallax>
        {heroSlides.map((s, i) => (
          <div key={s.src} className={`hero__slide ${i === active ? 'is-active' : ''}`} aria-hidden={i !== active}>
            <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="100vw" />
          </div>
        ))}
        <div className="hero__dots" role="group" aria-label="Choose photo">
          {heroSlides.map((s, i) => (
            <button key={s.src} className={`hero__dot ${i === active ? 'is-active' : ''}`} aria-label={`Show photo: ${s.alt}`} aria-pressed={i === active} onClick={() => setActive(i)}>
              <span style={{ animationDuration: `${DURATION}ms` }} />
            </button>
          ))}
        </div>
      </div>
      <div className="hero__plate" data-reveal>
        <SplitTitle as="h1" text="Shaping the future through dance" accent="dance" className="hero__title" />
        <p className="lead">
          India&apos;s premier ballet institute, affiliated to ISTD London since 2006. New admissions open for August 2026, ages 4–18.
        </p>
        <div className="btns">
          <a href="#contact" className="btn btn--pink">Register for 2026</a>
          <a href="#academy" className="btn btn--line">Explore the academy</a>
        </div>
      </div>
    </section>
  );
}
