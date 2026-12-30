'use client';

import { useCallback, useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { details, process, projects, projectById, site, ui, type Lang } from '@/lib/content';
import Composition from './Composition';
import Hero from './Hero';
import Menu from './Menu';
import ProjectViewer from './ProjectViewer';
import { ArrowUp, ArrowUpRight, Moon, Plus, ProcessIcon, Sun } from './Icons';

type Theme = 'light' | 'dark';

export default function Portfolio({ lang }: { lang: Lang }) {
  const t = ui;
  const other: Lang = lang === 'fa' ? 'en' : 'fa';
  const otherHref = other === 'en' ? '/en/' : '/';

  const [theme, setTheme] = useState<Theme>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  /* Sync with the pre-paint inline script (theme) and the scroll state. */
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Reveal on scroll. */
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
    nodes.forEach(node => io.observe(node));
    return () => io.disconnect();
  }, []);

  /* Deep links: /#work/power opens the case study. */
  useEffect(() => {
    const sync = () => {
      const match = window.location.hash.match(/^#work\/([a-z-]+)$/);
      const id = match && projectById(match[1]) ? match[1] : null;
      setActiveId(id);
    };
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(previous => {
      const next: Theme = previous === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('zg-theme', next);
      } catch {
        /* private mode */
      }
      return next;
    });
  }, []);

  const switchLang = useCallback(
    (event: ReactMouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      try {
        localStorage.setItem('zg-language', other);
      } catch {
        /* private mode */
      }
      const hash = activeId ? `#work/${activeId}` : '';
      window.location.href = otherHref + hash;
    },
    [activeId, other, otherHref],
  );

  const openProject = useCallback((id: string) => {
    setActiveId(id);
    const hash = `#work/${id}`;
    if (window.location.hash !== hash) {
      window.history.pushState({ zgWork: id, zgPushed: true }, '', hash);
    }
  }, []);

  const closeViewer = useCallback(() => {
    const state = window.history.state as { zgPushed?: boolean } | null;
    if (state?.zgPushed) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      setActiveId(null);
    }
  }, []);

  const switchProject = useCallback((id: string) => {
    setActiveId(id);
    const state = window.history.state as { zgPushed?: boolean } | null;
    window.history.replaceState(state, '', `#work/${id}`);
  }, []);

  const jump = useCallback((id: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const el = document.getElementById(id);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);

  const jumpTop = useCallback((event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);

  const active = activeId ? projectById(activeId) : null;
  const { phone, phoneDisplay, email } = site.contact;
  const socials = [
    { key: 'instagram', href: site.contact.instagram, label: 'Instagram' },
    { key: 'telegram', href: site.contact.telegram, label: 'Telegram' },
    { key: 'linkedin', href: site.contact.linkedin, label: 'LinkedIn' },
  ].filter(s => s.href);
  const themeLabel = theme === 'dark'
    ? lang === 'fa' ? 'حالت روشن' : 'Light mode'
    : lang === 'fa' ? 'حالت تاریک' : 'Dark mode';

  return (
    <>
      <a className="skip" href="#main">{t.skip[lang]}</a>

      <aside className="rail rail--l">
        <a className="rail-contact" href="#contact" onClick={jump('contact')}>{t.contactCta[lang]}</a>
      </aside>
      <aside className="rail rail--r">
        <button type="button" className="rail-plus" aria-label={t.menu[lang]} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          <Plus size={24} />
        </button>
        <span className="rail-sign" dir="ltr">© zahra goudarzi rad</span>
      </aside>

      <div className={`utils${scrolled ? ' is-hidden' : ''}`} dir="ltr">
        <a className="utils-link" href={otherHref} hrefLang={other} onClick={switchLang} aria-label={t.langLabel[lang]}>
          {lang === 'fa' ? 'EN' : 'FA'}
        </a>
        <span className="utils-sep" aria-hidden="true" />
        <button type="button" className="utils-theme" onClick={toggleTheme} aria-label={`${t.theme[lang]} — ${themeLabel}`}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>

      <header className={`mbar${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-hidden' : ''}`}>
        <a className="wordmark" href="#top" dir="ltr" aria-label="Zahra Goudarzi Rad — top" onClick={jumpTop}>
          zgr<span>.</span>
        </a>
        <div className="mbar-tools">
          <a className="mbar-lang" href={otherHref} hrefLang={other} onClick={switchLang} aria-label={t.langLabel[lang]}>
            {lang === 'fa' ? 'EN' : 'FA'}
          </a>
          <button type="button" className="mbar-theme" onClick={toggleTheme} aria-label={`${t.theme[lang]} — ${themeLabel}`}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" className="mbar-menu" aria-label={t.menu[lang]} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <span>{t.menu[lang]}</span>
            <Plus size={20} />
          </button>
        </div>
      </header>

      <div className="site">
        <main id="main">
          <Hero lang={lang} />

          {/* ------------------------------------------------ statement */}
          <section className="intro" aria-labelledby="intro-title">
            <div className="shell intro-grid">
              <p className="eyebrow" data-reveal>{t.introLabel[lang]}</p>
              <h2 id="intro-title" className="statement" data-reveal>
                <span className="statement-a">{t.introA[lang]}</span>{' '}
                <span className="statement-b">{t.introB[lang]}</span>
              </h2>
              <p className="intro-note" data-reveal>{t.introNote[lang]}</p>
            </div>
          </section>

          {/* ------------------------------------------------ selected work */}
          <section className="work" id="work" aria-labelledby="work-title">
            <div className="shell">
              <div className="work-head" data-reveal>
                <h2 id="work-title" className="sec-title">
                  <span className="line-mask"><span>{t.workTitle[lang]}</span></span>
                </h2>
                <span className="work-count">{t.workCount[lang]}</span>
              </div>

              <div className="work-grid">
                {projects.map(project => (
                  <article key={project.id} className={`work-card work-card--${project.id}`} data-reveal>
                    <button
                      type="button"
                      className="work-hit"
                      onClick={() => openProject(project.id)}
                      aria-label={`${t.openProject[lang]}: ${project.title[lang]}`}
                    />
                    <Composition project={project} />
                    <div className="work-meta">
                      <div className="work-meta-row">
                        <span className="work-idx" dir="ltr">{project.index}</span>
                        <h3 className="work-name">{project.title[lang]}</h3>
                        <span className="work-go" aria-hidden="true"><ArrowUpRight size={20} /></span>
                      </div>
                      <p className="work-tag">{project.tagline[lang]}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------ process */}
          <section className="process" id="process" aria-labelledby="process-title">
            <div className="shell">
              <div className="process-head" data-reveal>
                <p className="eyebrow">{t.processLabel[lang]}</p>
                <h2 id="process-title" className="sec-title sec-title--big">
                  <span className="line-mask"><span>{t.processTitleA[lang]}</span></span>
                  <span className="line-mask"><span className="olive">{t.processTitleB[lang]}</span></span>
                </h2>
              </div>

              <ol className="process-list">
                {process.map((step, i) => (
                  <li key={step.n} className="process-row" data-reveal style={{ ['--rd' as string]: `${i * 70}ms` }}>
                    <span className="process-n" dir="ltr">{step.n}</span>
                    <div className="process-copy">
                      <h3>{step.title[lang]}</h3>
                      <p>{step.body[lang]}</p>
                    </div>
                    <span className="process-icon" aria-hidden="true"><ProcessIcon kind={step.icon} /></span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ------------------------------------------------ about */}
          <section className="about" id="about" aria-labelledby="about-title">
            <div className="shell">
              <div className="about-grid">
                <div className="about-copy" data-reveal>
                  <p className="eyebrow">{t.aboutLabel[lang]}</p>
                  <h2 id="about-title" className="about-title">
                    <span className="line-mask"><span>{t.aboutTitleA[lang]}</span></span>
                    <span className="line-mask"><span className="olive">{t.aboutTitleB[lang]}</span></span>
                  </h2>
                  <p>{t.aboutBio[lang]}</p>
                  <p>{t.aboutBio2[lang]}</p>
                </div>

                <div className="about-side" data-reveal>
                  <dl className="facts">
                    {t.facts.map(fact => (
                      <div key={fact.label.en} className="fact">
                        <dt>{fact.label[lang]}</dt>
                        <dd>{fact.value[lang]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="detail-strip" aria-label={t.detailLabel[lang]}>
                {details.map((detail, i) => (
                  <figure key={detail.src} className={`detail detail--${i + 1}`} data-reveal style={{ ['--rd' as string]: `${i * 90}ms` }}>
                    <img src={detail.src} width={detail.w} height={detail.h} alt={detail.caption[lang]} loading="lazy" decoding="async" />
                    <figcaption>{detail.caption[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------ contact */}
          <section className="contact" id="contact" aria-labelledby="contact-title">
            <div className="shell">
              <div className="contact-top">
                <p className="eyebrow eyebrow--onorange" data-reveal>{t.contactLabel[lang]}</p>
                <h2 id="contact-title" className="contact-title" data-reveal>
                  <span className="contact-line">{t.contactA[lang]}</span>
                  <span className="contact-line contact-line--b">{t.contactB[lang]}</span>
                </h2>
                <div className="contact-info" data-reveal>
                  <p className="contact-note">{t.contactNote[lang]}</p>
                  {phone || email ? (
                    <div className="contact-actions">
                      {phone && (
                        <a className="contact-email contact-phone" href={`tel:${phone}`} dir="ltr">
                          {phoneDisplay}
                          <ArrowUpRight size={24} />
                        </a>
                      )}
                      {email && (
                        <a className="contact-email" href={`mailto:${email}`} dir="ltr">
                          {email}
                          <ArrowUpRight size={24} />
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="contact-pending">{t.contactPending[lang]}</p>
                  )}
                </div>
              </div>

              <div className="contact-foot">
                <button type="button" className="contact-brand" dir="ltr" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={t.backTop[lang]}>
                  zgr<span>.</span>
                </button>
                <nav className="contact-nav" aria-label={t.menu[lang]}>
                  <a href="#work" onClick={jump('work')}>{t.work[lang]}</a>
                  <a href="#process" onClick={jump('process')}>{t.process[lang]}</a>
                  <a href="#about" onClick={jump('about')}>{t.about[lang]}</a>
                  <a href="#contact" onClick={jump('contact')}>{t.contact[lang]}</a>
                </nav>
                <div className="contact-side">
                  {socials.length > 0 && (
                    <div className="contact-social">
                      {socials.map(social => (
                        <a key={social.key} href={social.href} target="_blank" rel="noreferrer noopener">
                          {social.label}
                          <ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="contact-prefs">
                    <a href={otherHref} hrefLang={other} onClick={switchLang}>{other === 'en' ? 'English' : 'فارسی'}</a>
                    <button type="button" onClick={toggleTheme}>{themeLabel}</button>
                  </div>
                </div>
              </div>

              <div className="contact-base">
                <span dir="ltr">© zahra goudarzi rad</span>
                <span className="contact-foot-note">{t.footerNote[lang]}</span>
                <a href="#top" className="to-top" onClick={jumpTop}>
                  {t.backTop[lang]}
                  <ArrowUp size={14} />
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>

      {menuOpen && (
        <Menu
          lang={lang}
          onClose={() => setMenuOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          otherHref={otherHref}
          onSwitchLang={switchLang}
        />
      )}

      {active && (
        <ProjectViewer
          key={active.id}
          project={active}
          lang={lang}
          onClose={closeViewer}
          onSwitch={switchProject}
        />
      )}
    </>
  );
}
