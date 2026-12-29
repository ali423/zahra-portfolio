'use client';

import { MouseEvent as ReactMouseEvent, useEffect, useRef } from 'react';
import { ui, type Lang } from '@/lib/content';
import { ArrowUpRight, Close } from './Icons';

export default function Menu({
  lang,
  onClose,
  theme,
  onToggleTheme,
  otherHref,
  onSwitchLang,
}: {
  lang: Lang;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  otherHref: string;
  onSwitchLang: (event: ReactMouseEvent<HTMLAnchorElement>) => void;
}) {
  const t = ui;
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const links = [
    { id: 'work', label: t.work },
    { id: 'process', label: t.process },
    { id: 'about', label: t.about },
    { id: 'contact', label: t.contact },
  ];

  const go = (id: string) => {
    onClose();
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      if (id === 'top') window.history.replaceState(null, '', window.location.pathname + window.location.search);
    });
  };

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.classList.add('is-locked');
    html.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && rootRef.current) {
        const nodes = rootRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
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
    return () => {
      window.removeEventListener('keydown', onKey);
      html.classList.remove('is-locked');
      html.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="menu" role="dialog" aria-modal="true" aria-label={t.menu[lang]} ref={rootRef}>
      <div className="menu-top">
        <button type="button" className="wordmark menu-brand" dir="ltr" onClick={() => go('top')} aria-label="Zahra Goudarzi Rad — home">
          zgr<span>.</span>
        </button>
        <button ref={closeRef} type="button" className="menu-close" onClick={onClose} aria-label={t.close[lang]}>
          <span>{t.close[lang]}</span>
          <Close size={22} />
        </button>
      </div>

      <nav className="menu-nav" aria-label={t.menu[lang]}>
        {links.map((link, i) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            style={{ ['--i' as string]: String(i) }}
            onClick={event => {
              event.preventDefault();
              go(link.id);
            }}
          >
            <span className="menu-num" dir="ltr">
              0{i + 1}
            </span>
            <span className="menu-label">{link.label[lang]}</span>
            <ArrowUpRight size={30} className="menu-arrow" />
          </a>
        ))}
      </nav>

      <div className="menu-foot">
        <div className="menu-prefs">
          <a href={otherHref} hrefLang={lang === 'fa' ? 'en' : 'fa'} onClick={onSwitchLang}>
            {lang === 'fa' ? 'English' : 'فارسی'}
          </a>
          <button type="button" onClick={onToggleTheme}>
            {theme === 'dark'
              ? lang === 'fa' ? 'حالت روشن' : 'Light mode'
              : lang === 'fa' ? 'حالت تاریک' : 'Dark mode'}
          </button>
        </div>
        <p className="menu-sign" dir="ltr">
          © zahra goudarzi rad
        </p>
      </div>
    </div>
  );
}
