import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About', num: '01' },
  { id: 'logos', label: 'Logos', num: '02' },
  { id: 'branding', label: 'Branding', num: '03' },
  { id: 'posters', label: 'Posters', num: '04' },
  { id: 'carousels', label: 'Carousels', num: '05' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);

      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.36) {
            current = item.id;
          }
        }
      }
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 80) {
        current = 'contact';
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(id);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <nav className="site-nav" aria-label="Primary navigation">
          <a
            href="#top"
            className="site-wordmark"
            onClick={(e) => handleLinkClick(e, 'top')}
            aria-label="Anshu Yadav Home"
          >
            {PROFILE.name}
            <span className="site-wordmark-dot" aria-hidden="true">.</span>
          </a>

          <ul className="site-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`site-nav-link ${activeId === item.id ? 'is-active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="site-nav-right">
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="site-nav-meta"
              aria-label={`Instagram ${PROFILE.instagramHandle}`}
            >
              IG
            </a>
            <span className="site-nav-sep" aria-hidden="true">/</span>
            <a
              href="#contact"
              className={`site-nav-contact ${activeId === 'contact' ? 'is-active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              Contact
            </a>
          </div>

          <button
            type="button"
            className={`site-menu-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="site-menu-label">{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="site-menu-lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </nav>

        <div className="site-scroll-line" style={{ width: `${progress}%` }} aria-hidden="true" />
      </header>

      <div className={`editorial-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="editorial-drawer-body">
          <p className="editorial-drawer-kicker">Graphic Designer · India</p>
          <nav className="editorial-drawer-list" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`editorial-drawer-item ${activeId === item.id ? 'is-active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                <span className="editorial-drawer-text">{item.label}</span>
                <span className="editorial-drawer-mark" aria-hidden="true">→</span>
              </a>
            ))}
            <a
              href="#contact"
              className={`editorial-drawer-item ${activeId === 'contact' ? 'is-active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              <span className="editorial-drawer-text">Contact</span>
              <span className="editorial-drawer-mark" aria-hidden="true">→</span>
            </a>
          </nav>
        </div>

        <div className="editorial-drawer-footer">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a href={PROFILE.instagramUrl} target="_blank" rel="noreferrer">
            {PROFILE.instagramHandle}
          </a>
        </div>
      </div>
    </>
  );
}
