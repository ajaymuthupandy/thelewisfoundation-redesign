'use client';

import { useState } from 'react';
import Image from 'next/image';
import SplitTitle from './SplitTitle';
import { posts } from './content';

export default function Journal() {
  const [open, setOpen] = useState(0);

  return (
    <section id="journal" className="sec journal">
      <SplitTitle text="Peek into our world" accent="world" className="h-xl journal__title" />
      <div className="journal__row">
        {posts.map((p, i) => (
          <button
            key={p.title}
            className={`post ${i === open ? 'is-open' : ''}`}
            data-reveal
            style={{ ['--d' as string]: i * 2 }}
            aria-expanded={i === open}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
          >
            <Image src={p.img} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" />
            <span className="post__body">
              <span className="post__date">{p.date}</span>
              <span className="post__title">{p.title}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
