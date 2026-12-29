'use client';

import { useEffect, useRef, useState } from 'react';
import { site, ui, type Lang } from '@/lib/content';
import { ArrowDown } from './Icons';

export default function Hero({ lang }: { lang: Lang }) {
  const heroRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);

  /* Reveal the hero as one finished artwork: wait for the portrait to decode. */
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setReady(true);
    };
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      finish();
    } else if (img) {
      img.addEventListener('load', finish, { once: true });
      img.addEventListener('error', finish, { once: true });
    }
    const fallback = window.setTimeout(finish, 1500);
    return () => {
      window.clearTimeout(fallback);
      img?.removeEventListener('load', finish);
      img?.removeEventListener('error', finish);
    };
  }, []);

  /* Very light depth movement between the name, the portrait and the copy. */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let visible = true;

    const update = () => {
      raf = 0;
      if (reduced.matches || window.innerWidth < 1024) {
        el.style.setProperty('--hp', '0');
        return;
      }
      const h = el.offsetHeight || 1;
      const p = Math.min(1.15, Math.max(0, window.scrollY / h));
      el.style.setProperty('--hp', p.toFixed(4));
    };
    const schedule = () => {
      if (!raf && visible) raf = window.requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    }, { threshold: 0 });
    io.observe(el);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const [lineA, lineB] = ui.heroHeading[lang].split('\n');
  const lede = ui.heroLede[lang];

  return (
    <section className={`hero${ready ? ' is-ready' : ''}`} ref={heroRef} aria-labelledby="hero-title" id="top">
      <div className="hero-inner">
        <p className="hero-role">
          <span className="hero-role-dot" aria-hidden="true" />
          {site.role[lang]}
        </p>

        <h1 id="hero-title" className="hero-heading">
          <span className="hero-line"><span>{lineA}</span></span>
          <span className="hero-line hero-line--b"><span>{lineB}</span></span>
        </h1>

        <div className="hero-name" dir="ltr" aria-hidden="true">
          <span>zahra</span>
        </div>

        <figure className="hero-figure">
          <img
            ref={imgRef}
            src="/images/models/hero-zahra.webp"
            width={1019}
            height={1101}
            alt={lang === 'fa' ? 'زهرا گودرزی‌راد پشت میز کار، در حال کار با لپ‌تاپ' : 'Zahra Goudarzi Rad at her desk, working on a laptop'}
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
        </figure>

        <div className="hero-copy">
          <p className="hero-lede">{lede}</p>
          <a className="text-link" href="#work">
            <span>{ui.heroLink[lang]}</span>
            <ArrowDown size={16} />
          </a>
        </div>

        <p className="hero-cue" aria-hidden="true">
          <span className="hero-cue-line" />
          {ui.heroScroll[lang]}
        </p>
      </div>
    </section>
  );
}
