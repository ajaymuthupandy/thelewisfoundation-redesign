'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useSpring } from 'framer-motion';
import { nav } from './content';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // Shadow once the page moves; the header itself never changes size, so nothing jitters.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The menu item whose section covers the middle of the screen is the active one.
  useEffect(() => {
    const ids = nav.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(ids.includes(e.target.id) ? e.target.id : '');
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    document.querySelectorAll('main > section').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Slide the pink underline under the active link (desktop menu only).
  useLayoutEffect(() => {
    const move = () => {
      const bar = barRef.current;
      const link = navRef.current?.querySelector<HTMLElement>(`a[href="#${active}"]`);
      if (!bar) return;
      if (!link || window.matchMedia('(max-width: 1060px)').matches) {
        bar.style.opacity = '0';
        return;
      }
      bar.style.opacity = '1';
      bar.style.width = `${link.offsetWidth}px`;
      bar.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    move();
    window.addEventListener('resize', move);
    return () => window.removeEventListener('resize', move);
  }, [active]);

  return (
    <header className={`hdr ${scrolled ? 'is-scrolled' : ''}`} id="top">
      <a href="#home" className="hdr__logo" aria-label="The Lewis Foundation of Classical Ballet, back to top" onClick={() => setOpen(false)}>
        <Image src="/media/tlfcb-logo.png" alt="The Lewis Foundation of Classical Ballet" width={474} height={230} priority />
      </a>
      <nav ref={navRef} className={`hdr__nav ${open ? 'is-open' : ''}`} aria-label="Main">
        {nav.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={`navlink ${active === l.href.slice(1) ? 'is-active' : ''}`}
            aria-current={active === l.href.slice(1) ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn btn--pink hdr__cta" onClick={() => setOpen(false)}>
          Register
        </a>
        <span ref={barRef} className="hdr__bar" aria-hidden="true" />
      </nav>
      <button className={`hdr__burger ${open ? 'is-open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span />
        <span />
      </button>
      <motion.span className="hdr__progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
