'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 1. Sets data-in on every [data-reveal] element once it enters the screen. Attributes, not classes:
//    React rewrites className on re-render (e.g. Journal hover), which would wipe a class and hide the
//    element again. Without JS nothing is hidden, because the hidden start state only applies under
//    html[data-js].
// 2. Photos in a [data-parallax] frame drift a little as the frame passes through the screen. GSAP only
//    animates the frame's --py variable; the frame clips the photo, so nothing leaves its section.
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-js', '');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute('data-in', '');
          io.unobserve(e.target);
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 10% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

    // A fast scroll or menu jump can carry an element from below the screen to above it between two
    // observer checks, so it never "intersects". Reveal anything that has reached the screen or passed it.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.setAttribute('data-in', '');
          io.unobserve(el);
        }
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { '--py': '-5%' }, { '--py': '5%', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      mm.revert();
      window.removeEventListener('load', refresh);
    };
  }, []);
  return null;
}
