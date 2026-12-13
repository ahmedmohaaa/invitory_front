// src/components/Footer/Footer.jsx
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Logo from '../Logo/Logo';
import './Footer.css';

const COPY = {
  ar: {
    explore: 'استكشف',
    company: 'الشركة والدعم',
    home: 'الرئيسية',
    reviews: 'آراء العملاء',
    myInv: 'دعواتي',
    contactUs: 'تواصل معنا',
    privacy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
    login: 'تسجيل الدخول',
    signup: 'إنشاء حساب',
    address: 'الرياض، المملكة العربية السعودية',
    hours: 'الأحد – الخميس · 9 ص – 6 م',
    share: 'شارك المنصة',
    copy: 'نسخ الرابط',
    copied: 'تم النسخ ✓',
    newsTitle: 'ابقَ على اطلاع',
    newsSub: 'نصائح تصميم وإلهام للمناسبات — رسالة واحدة شهرياً، بلا إزعاج.',
    newsPlaceholder: 'بريدك الإلكتروني',
    subscribe: 'اشترك',
    newsOk: 'تم الاشتراك بنجاح! تفقد بريدك للتأكيد.',
    newsBad: 'أدخل بريداً إلكترونياً صحيحاً.',
    top: 'أعلى الصفحة',
    wa: 'واتساب',
    tg: 'تيليجرام',
    x: 'منصة X',
  },
  en: {
    explore: 'Explore',
    company: 'Company & Support',
    home: 'Home',
    reviews: 'Testimonials',
    myInv: 'My Invitations',
    contactUs: 'Contact us',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    login: 'Sign in',
    signup: 'Create account',
    address: 'Riyadh, Saudi Arabia',
    hours: 'Sun – Thu · 9 AM – 6 PM',
    share: 'Share the platform',
    copy: 'Copy link',
    copied: 'Copied ✓',
    newsTitle: 'Stay in the loop',
    newsSub: 'Design tips and occasion inspiration — one email a month, no noise.',
    newsPlaceholder: 'Your email address',
    subscribe: 'Subscribe',
    newsOk: 'Subscribed successfully! Check your inbox to confirm.',
    newsBad: 'Enter a valid email address.',
    top: 'Back to top',
    wa: 'WhatsApp',
    tg: 'Telegram',
    x: 'X',
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Footer() {
  const { t, lang } = useLanguage();
  const c = COPY[lang];
  const year = new Date().getFullYear();
  const rootRef = useRef(null);

  const [email, setEmail] = useState('');
  const [newsState, setNewsState] = useState('idle'); // idle | error | done
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }),
      { threshold: 0.12 },
    );
    rootRef.current?.querySelectorAll('.footer__reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://www.invitory.net';
  const shareText = lang === 'ar'
    ? 'أنشئ دعوتك الرقمية التفاعلية مع Invitory — دعوات، تأكيدات حضور، وذكريات في مكان واحد:'
    : 'Create your interactive digital invitation with Invitory — invitations, RSVPs and memories in one place:';

  const shareLinks = [
    {
      key: 'wa', label: c.wa, href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${siteUrl}`)}`,
      icon: <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />,
      fill: true,
    },
    {
      key: 'tg', label: c.tg, href: `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encodeURIComponent(shareText)}`,
      icon: <path d="M21.5 4.5L2.5 12l6 2 2 7 3-4 5 4 3-15zm-5 3L8 14l-.5 3 2-3 6.5 3.5L16.5 7.5z" />,
      fill: true,
    },
    {
      key: 'x', label: c.x, href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(siteUrl)}`,
      icon: <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L1.6 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20z" />,
      fill: true,
    },
  ];

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(siteUrl); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = siteUrl; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const subscribe = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) { setNewsState('error'); return; }
    setNewsState('done');
  };

  return (
    <footer className="footer" id="contact" ref={rootRef}>
      <div className="container footer__grid">
        {/* العلامة */}
        <div className="footer__brand footer__reveal">
          <Logo light />
          <p className="footer__tagline">{t('footer.tagline')}</p>

          <p className="footer__share-label">{c.share}</p>
          <div className="footer__social">
            {shareLinks.map((s) => (
              <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label} aria-label={s.label}>
                <svg viewBox="0 0 24 24" width="17" height="17" fill={s.fill ? 'currentColor' : 'none'} stroke={s.fill ? 'none' : 'currentColor'} strokeWidth="1.8" aria-hidden="true">{s.icon}</svg>
              </a>
            ))}
            <button type="button" className={copied ? 'is-done' : ''} onClick={copyLink} title={c.copy} aria-label={c.copy}>
              {copied ? (
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
              )}
            </button>
          </div>
          {copied && <span className="footer__copied" role="status">{c.copied}</span>}
        </div>

        {/* استكشف */}
        <nav className="footer__col footer__reveal" style={{ transitionDelay: '80ms' }} aria-label={c.explore}>
          <h3>{c.explore}</h3>
          <ul>
            <li><a href="#home">{c.home}</a></li>
            <li><a href="#templates">{t('nav.templates')}</a></li>
            <li><a href="#prices">{t('nav.prices')}</a></li>
            <li><a href="#studio">{t('nav.studio')}</a></li>
            <li><a href="#reviews">{c.reviews}</a></li>
            <li><Link to="/my-invitations">{c.myInv}</Link></li>
          </ul>
        </nav>

        {/* الشركة والدعم */}
        <nav className="footer__col footer__reveal" style={{ transitionDelay: '160ms' }} aria-label={c.company}>
          <h3>{c.company}</h3>
          <ul>
            <li><Link to="/privacy">{c.privacy}</Link></li>
            <li><Link to="/terms">{c.terms}</Link></li>
            <li><Link to="/login">{c.login}</Link></li>
            <li><Link to="/signup">{c.signup}</Link></li>
            <li><a href="#contact">{c.contactUs}</a></li>
          </ul>
        </nav>

        {/* تواصل */}
        <address className="footer__col footer__contact footer__reveal" style={{ transitionDelay: '240ms' }}>
          <h3>{t('footer.contactTitle')}</h3>
          <a href={`mailto:${t('footer.email')}`}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
            {t('footer.email')}
          </a>
          <a href={`tel:${t('footer.phone').replace(/\s/g, '')}`} dir="ltr">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg>
            {t('footer.phone')}
          </a>
          <span className="footer__static">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
            {c.address}
          </span>
          <span className="footer__static">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
            {c.hours}
          </span>
        </address>
      </div>

      {/* النشرة البريدية */}
      <div className="container footer__news footer__reveal">
        <div className="footer__news-copy">
          <strong>{c.newsTitle}</strong>
          <span>{c.newsSub}</span>
        </div>
        {newsState === 'done' ? (
          <p className="footer__news-ok" role="status">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
            {c.newsOk}
          </p>
        ) : (
          <form className="footer__news-form" onSubmit={subscribe} noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (newsState === 'error') setNewsState('idle'); }}
              placeholder={c.newsPlaceholder}
              aria-label={c.newsPlaceholder}
              className={newsState === 'error' ? 'is-bad' : ''}
              dir="ltr"
            />
            <button type="submit">{c.subscribe}</button>
            {newsState === 'error' && <span className="footer__news-bad" role="alert">{c.newsBad}</span>}
          </form>
        )}
      </div>

      {/* الشريط السفلي */}
      <div className="container footer__bottom footer__reveal">
        <p className="footer__rights">© {year} Invitory — {t('footer.rights')}</p>
        <nav className="footer__legal" aria-label="Legal">
          <Link to="/privacy">{c.privacy}</Link>
          <i aria-hidden="true">·</i>
          <Link to="/terms">{c.terms}</Link>
        </nav>
        <button
          type="button"
          className="footer__top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={c.top}
          title={c.top}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          {c.top}
        </button>
      </div>
    </footer>
  );
}
