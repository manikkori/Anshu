import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'logos', label: 'Logos' },
  { id: 'branding', label: 'Branding' },
  { id: 'posters', label: 'Posters' },
  { id: 'carousels', label: 'Carousels' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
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
      <header className="nav-wrap">
        <nav className={`navbar ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
          <a
            href="#top"
            className="nav-brand"
            onClick={(e) => handleLinkClick(e, 'top')}
            aria-label="Anshu Yadav Home"
          >
            <div className="nav-monogram">
              A<span>.</span>
            </div>
            <div className="nav-brand-text">
              <span className="nav-brand-name">{PROFILE.name}</span>
              <span className="nav-brand-sub">Graphic Designer</span>
            </div>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-insta-btn"
              title={`Instagram ${PROFILE.instagramHandle}`}
              aria-label={`Follow Anshu on Instagram ${PROFILE.instagramHandle}`}
            >
              <img src="/images/icons/instagram.svg" alt="Instagram" />
            </a>

            <a
              href="#contact"
              className="nav-hire"
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              <span className="nav-status-dot" aria-hidden="true" />
              <span>Hire Me</span>
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              className="nav-burger"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          <div className="nav-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
        </nav>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="mobile-drawer-link"
            onClick={(e) => handleLinkClick(e, item.id)}
          >
            {item.label}
          </a>
        ))}

        <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
          <a
            href="#contact"
            className="pill-btn pill-btn--solid"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            <span className="nav-status-dot" aria-hidden="true" />
            Hire Me
            <ArrowUpRight size={16} />
          </a>
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="pill-btn"
          >
            <img src="/images/icons/instagram.svg" alt="" style={{ width: 18, height: 18, borderRadius: 5 }} />
            {PROFILE.instagramHandle}
          </a>
        </div>
      </div>
    </>
  );
}
