// src/components/LegalLayout/LegalLayout.jsx
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import './LegalLayout.css';

const UI = {
  ar: {
    toc: 'محتويات المستند',
    current: 'القسم الحالي',
    print: 'طباعة / PDF',
    copy: 'نسخ الرابط',
    copied: 'تم النسخ ✓',
    top: 'العودة للأعلى',
    updated: 'آخر تحديث',
    version: 'الإصدار',
    read: 'دقائق قراءة',
    contactTitle: 'التواصل بخصوص هذا المستند',
    contactText: 'لأي استفسار أو طلب متعلق بهذا المستند، راسلنا على البريد أدناه وسنرد خلال 30 يوماً كحد أقصى.',
    email: 'legal@invitory.net',
    related: 'المستند ذو الصلة',
    agree: 'إنشاء حساب والموافقة على الشروط',
    seal: 'مستند رسمي',
  },
  en: {
    toc: 'Document Contents',
    current: 'Current section',
    print: 'Print / PDF',
    copy: 'Copy link',
    copied: 'Copied ✓',
    top: 'Back to top',
    updated: 'Last updated',
    version: 'Version',
    read: 'min read',
    contactTitle: 'Contact Regarding This Document',
    contactText: 'For any question or request related to this document, email us below and we will respond within 30 days at most.',
    email: 'legal@invitory.net',
    related: 'Related document',
    agree: 'Create an account & accept the Terms',
    seal: 'Official document',
  },
};

function Block({ b, lang }) {
  if (b.type === 'p') return <p className="legal__p">{b[lang]}</p>;
  if (b.type === 'ul') {
    return (
      <ul className="legal__list">
        {b.items.map((it, i) => <li key={i}>{it[lang]}</li>)}
      </ul>
    );
  }
  if (b.type === 'defs') {
    return (
      <dl className="legal__defs">
        {b.items.map((it, i) => (
          <div key={i}>
            <dt>{it.term[lang]}</dt>
            <dd>{it.def[lang]}</dd>
          </div>
        ))}
      </dl>
    );
  }
  if (b.type === 'note') {
    return (
      <aside className={`legal__note legal__note--${b.tone || 'info'}`}>
        <strong>{b.title[lang]}</strong>
        <p>{b[lang]}</p>
      </aside>
    );
  }
  return null;
}

export default function LegalLayout({ doc, sibling }) {
  const { lang } = useLanguage();
  const u = UI[lang];
  const [active, setActive] = useState(doc.sections[0]?.id);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const articleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const el = articleRef.current;
      if (el) {
        const total = el.offsetHeight - window.innerHeight;
        const done = Math.min(Math.max(-el.getBoundingClientRect().top, 0), Math.max(total, 1));
        setProgress(total > 0 ? done / total : 1);
      }
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-25% 0px -65% 0px' },
    );
    const rev = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); rev.unobserve(e.target); }
      }),
      { threshold: 0.06 },
    );
    document.querySelectorAll('.legal__section').forEach((s) => { spy.observe(s); rev.observe(s); });
    return () => { spy.disconnect(); rev.disconnect(); };
  }, [lang, doc]);

  const copyLink = async () => {
    const url = window.location.href;
    try { await navigator.clipboard.writeText(url); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = url; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeTitle = doc.sections.find((s) => s.id === active)?.title[lang]
    || (active === 'contact' ? u.contactTitle : '');

  const tocLinks = (
    <ol>
      {doc.sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className={active === s.id ? 'is-active' : ''} aria-current={active === s.id ? 'true' : undefined}>
            <i>{String(i + 1).padStart(2, '0')}</i>
            <span>{s.title[lang]}</span>
          </a>
        </li>
      ))}
      <li>
        <a href="#contact" className={active === 'contact' ? 'is-active' : ''}>
          <i>✦</i><span>{u.contactTitle}</span>
        </a>
      </li>
    </ol>
  );

  return (
    <div className={`legal legal--${doc.key}`}>
      <div className="legal__progress" aria-hidden="true">
        <span style={{ width: `${progress * 100}%` }} />
      </div>

      <header className="legal__hero container">
        <span className="legal__eyebrow">{doc.eyebrow[lang]}</span>
        <h1 className="legal__title">{doc.title[lang]}</h1>
        <p className="legal__lead">{doc.lead[lang]}</p>

        <div className="legal__meta">
          <span><b>{u.updated}</b> {doc.updated[lang]}</span>
          <span><b>{u.version}</b> {doc.version}</span>
          <span><b>{doc.minutes}</b> {u.read}</span>
        </div>

        <div className="legal__actions">
          <button type="button" className="legal__btn" onClick={() => window.print()}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 9V3h12v6M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>
            {u.print}
          </button>
          <button type="button" className={`legal__btn ${copied ? 'is-done' : ''}`} onClick={copyLink}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
            {copied ? u.copied : u.copy}
          </button>
        </div>

        <span className="legal__seal" aria-hidden="true">
          <i>✦</i>
          <em>{u.seal}</em>
          <b>{doc.version}</b>
        </span>
      </header>

      <div className="legal__body container">
        <aside className="legal__toc">
          <p className="legal__toc-title">{u.toc}</p>
          <nav>{tocLinks}</nav>
          <div className="legal__toc-progress">
            <span style={{ width: `${progress * 100}%` }} />
          </div>
        </aside>

        <details className="legal__toc-mobile">
          <summary>
            <b>{u.current}:</b> {activeTitle}
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
          </summary>
          <nav>{tocLinks}</nav>
        </details>

        <article className="legal__article" ref={articleRef}>
          {doc.sections.map((s, i) => (
            <section id={s.id} key={s.id} className="legal__section">
              <header className="legal__section-head">
                <span className="legal__num">{String(i + 1).padStart(2, '0')}</span>
                <h2>{s.title[lang]}</h2>
              </header>
              {s.blocks.map((b, bi) => <Block key={bi} b={b} lang={lang} />)}
            </section>
          ))}

          <section id="contact" className="legal__section legal__contact">
            <header className="legal__section-head">
              <span className="legal__num">✦</span>
              <h2>{u.contactTitle}</h2>
            </header>
            <p className="legal__p">{u.contactText}</p>
            <a className="legal__mail" href={`mailto:${u.email}`}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
              {u.email}
            </a>
          </section>

          <Link className="legal__related" to={sibling.to}>
            <span>
              <b>{u.related}</b>
              <strong>{sibling.title[lang]}</strong>
              <em>{sibling.desc[lang]}</em>
            </span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>

          {doc.key === 'terms' && (
            <Link className="legal__agree" to="/signup">{u.agree}</Link>
          )}
        </article>
      </div>

      <button
        type="button"
        className={`legal__top ${showTop ? 'is-show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={u.top}
        title={u.top}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </div>
  );
}
