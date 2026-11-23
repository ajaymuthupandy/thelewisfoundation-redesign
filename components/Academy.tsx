'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SplitTitle from './SplitTitle';
import { disciplines } from './content';

export default function Academy() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const d = disciplines[active];

  return (
    <section id="academy" className="sec academy">
      <div className="academy__text">
        <SplitTitle text="India's premier ballet academy" accent="ballet" className="h-xl" />
        <p className="lead">World-class training under an internationally recognised curriculum, guided by nurturing, experienced teachers.</p>
        <ul className="academy__list" role="tablist" aria-label="Disciplines">
          {disciplines.map((x, i) => (
            <li key={x.name}>
              <button
                role="tab"
                aria-selected={i === active}
                className={`disc ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="disc__name">{x.name}</span>
                <span className="disc__text">{x.text}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="academy__also">
          Plus <strong>BarreFIT</strong> and <strong>Yoga</strong> for holistic development.
        </p>
      </div>
      <div className="academy__media" role="tabpanel" aria-label={d.name} data-parallax>
        <AnimatePresence initial={false}>
          <motion.div
            key={d.img.src}
            className="academy__img"
            initial={reduce ? { opacity: 0, zIndex: 2 } : { clipPath: 'inset(0 50% 0 50%)', zIndex: 2 }}
            animate={reduce ? { opacity: 1, zIndex: 2 } : { clipPath: 'inset(0 0% 0 0%)', zIndex: 2 }}
            exit={{ opacity: 1, zIndex: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={d.img.src} alt={d.img.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
