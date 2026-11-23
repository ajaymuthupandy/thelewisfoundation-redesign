'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { nav, socials, contact } from './content';

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // Keep --footer-h equal to the real footer height so the last section + footer fill one screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--footer-h', `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="ftr">
      <div className="ftr__top">
        <a href="#home" className="ftr__logo" aria-label="The Lewis Foundation of Classical Ballet, back to top">
          <Image src="/media/tlfcb-logo.png" alt="The Lewis Foundation of Classical Ballet" width={474} height={230} />
        </a>
        <nav className="ftr__nav" aria-label="Footer">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="navlink">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="ftr__bottom">
        <span>© 2026 {contact.name}</span>
        <div className="ftr__social">
          {socials.map((s) => (
            <a key={s.label} href={s.href} className="navlink" target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
