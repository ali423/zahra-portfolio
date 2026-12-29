'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { projects, ui, type Lang, type Project } from '@/lib/content';
import Composition from './Composition';
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from './Icons';

const fmt = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', { minimumIntegerDigits: 2, useGrouping: false }).format(n);

export default function ProjectViewer({
  project,
  lang,
  onClose,
  onSwitch,
}: {
  project: Project;
  lang: Lang;
  onClose: () => void;
  onSwitch: (id: string) => void;
}) {
  const t = ui;
  const gallery = project.gallery;
  const count = gallery.length;
  const [shown, setShown] = useState<{ cur: number; prev: number | null }>({ cur: 0, prev: null });
  const requested = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const pos = projects.findIndex(p => p.id === project.id);
  const nextProject = projects[(pos + 1) % projects.length];
  const prevProject = projects[(pos - 1 + projects.length) % projects.length];

  const goTo = useCallback(
    (raw: number) => {
      const next = ((raw % count) + count) % count;
      if (next === requested.current) return;
      requested.current = next;
      const loader = new Image();
      const commit = () => {
        setShown(s => (s.cur === next ? s : { cur: next, prev: s.cur }));
      };
      loader.onload = commit;
      loader.onerror = commit;
      loader.src = gallery[next].src;
    },
    [count, gallery],
  );

  /* Preload the neighbour images so the first step is instant. */
  useEffect(() => {
    if (count < 2) return;
    [1, count - 1].forEach(offset => {
      const img = new Image();
      img.src = gallery[offset].src;
    });
  }, [count, gallery]);

  /* Lock the page, focus the dialog, restore focus and scroll on close. */
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.classList.add('is-locked');
    html.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      html.classList.remove('is-locked');
      html.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  /* Keyboard navigation + a simple focus trap. */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        goTo(requested.current + 1);
        return;
      }
      if (event.key === 'ArrowLeft') {
        goTo(requested.current - 1);
        return;
      }
      if (event.key === 'Tab' && rootRef.current) {
        const nodes = rootRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !rootRef.current.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, onClose]);

  const current = gallery[shown.cur];
  const prevImg = shown.prev !== null ? gallery[shown.prev] : null;

  const altFor = (i: number) =>
    lang === 'fa'
      ? `${project.title.fa} — ${t.photo.fa} ${fmt(i + 1, 'fa')} از ${fmt(count, 'fa')}`
      : `${project.title.en} — ${t.photo.en} ${fmt(i + 1, 'en')} of ${fmt(count, 'en')}`;

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-labelledby="viewer-title" ref={rootRef}>
      <div className="viewer-scroll" ref={scrollRef}>
        <header className="viewer-bar">
          <button className="viewer-brand" onClick={onClose} aria-label={lang === 'fa' ? 'بازگشت به صفحهٔ اصلی' : 'Back to home'} dir="ltr">
            zgr<span>.</span>
          </button>
          <span className="viewer-index">
            {t.project[lang]} {fmt(pos + 1, lang)} / {fmt(projects.length, lang)}
          </span>
          <button ref={closeRef} className="viewer-close" onClick={onClose} aria-label={t.close[lang]}>
            <span>{t.close[lang]}</span>
            <Close size={20} />
          </button>
        </header>

        <div className="viewer-content">
          <div className="viewer-head">
            <p className="viewer-word" aria-hidden="true" dir="ltr">{project.composition.word}</p>
            <h2 id="viewer-title" className="viewer-title">{project.title[lang]}</h2>
            <p className="viewer-tagline">{project.tagline[lang]}</p>
          </div>

          <div className="viewer-cover">
            <Composition project={project} variant="banner" />
          </div>

          <div className="viewer-about">
            <p className="viewer-desc">{project.description[lang]}</p>
            <div className="viewer-scope">
              <h3>{t.projectMeta[lang]}</h3>
              <ul>
                {project.scope.map(item => (
                  <li key={item.en}>{item[lang]}</li>
                ))}
              </ul>
            </div>
          </div>

          <section className="viewer-gallery" aria-label={t.gallery[lang]}>
            <div className="stage">
              {prevImg && (
                <img className="stage-img stage-prev" src={prevImg.src} alt="" aria-hidden="true" />
              )}
              <img
                key={current.src}
                className="stage-img stage-cur"
                src={current.src}
                width={current.w}
                height={current.h}
                alt={altFor(shown.cur)}
                decoding="async"
                onAnimationEnd={() => setShown(s => (s.prev === null ? s : { ...s, prev: null }))}
              />
              <span className="stage-badge" aria-hidden="true">
                {fmt(shown.cur + 1, lang)} / {fmt(count, lang)}
              </span>
            </div>

            <div className="stage-bar">
              <div className="stage-nav">
                <button type="button" onClick={() => goTo(requested.current - 1)} aria-label={t.prev[lang]}>
                  <ArrowLeft size={20} />
                </button>
                <button type="button" onClick={() => goTo(requested.current + 1)} aria-label={t.next[lang]}>
                  <ArrowRight size={20} />
                </button>
              </div>
              <div className="stage-thumbs" role="tablist" aria-label={t.gallery[lang]}>
                {gallery.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={i === shown.cur}
                    aria-label={`${t.photo[lang]} ${fmt(i + 1, lang)}`}
                    className={i === shown.cur ? 'is-active' : undefined}
                    onClick={() => goTo(i)}
                  >
                    <img src={img.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
              <span className="stage-count" aria-live="polite">
                {fmt(shown.cur + 1, lang)} <i>/</i> {fmt(count, lang)}
              </span>
            </div>
          </section>

          <footer className="viewer-foot">
            <button type="button" className="viewer-next viewer-next--prev" onClick={() => onSwitch(prevProject.id)}>
              <span className="viewer-next-label">{t.prevProject[lang]}</span>
              <span className="viewer-next-name">
                <ArrowLeft size={18} />
                {prevProject.title[lang]}
              </span>
            </button>
            <button type="button" className="viewer-next" onClick={() => onSwitch(nextProject.id)}>
              <span className="viewer-next-label">{t.nextProject[lang]}</span>
              <span className="viewer-next-name">
                {nextProject.title[lang]}
                <ArrowUpRight size={20} />
              </span>
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
