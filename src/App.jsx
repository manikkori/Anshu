import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Check, Copy, ExternalLink } from 'lucide-react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Lightbox from './components/Lightbox';
import CarouselShowcase from './components/CarouselShowcase';
import {
  PROFILE,
  CAPSULE_IMAGES,
  TOC_LINKS,
  LOGOS,
  BRAND_PROJECTS,
  POSTER_CATEGORIES,
  POSTERS,
  POSTER_CONCEPTS,
  CAROUSEL_PROJECTS,
} from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [revealStarted, setRevealStarted] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [activePosterCat, setActivePosterCat] = useState('all');
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState({ items: [], index: null });

  const mainRef = useRef(null);
  const lenisRef = useRef(null);
  const posterGridRef = useRef(null);

  const filteredPosters = useMemo(
    () => (activePosterCat === 'all' ? POSTERS : POSTERS.filter((p) => p.category === activePosterCat)),
    [activePosterCat]
  );

  const activeConcept = useMemo(
    () => (activePosterCat === 'all' ? null : POSTER_CONCEPTS.find((c) => c.id === activePosterCat)),
    [activePosterCat]
  );

  const openLightbox = useCallback((items, index) => {
    setLightbox({ items, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, index: null }));
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  // Smooth scrolling via Lenis synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((id) => {
    if (id === 'top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.1 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Unhurried hero entrance + ScrollTrigger reveals (starts smoothly as curtain lifts)
  useEffect(() => {
    if (!revealStarted) return;

    const ctx = gsap.context(() => {
      const isMobile = window.matchMedia('(max-width: 680px)').matches;
      const scope = isMobile ? '.hero-mobile-only' : '.hero-desktop-only';

      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      heroTl
        .from(`${scope} .hero-glyph-anim`, {
          y: 54,
          opacity: 0,
          duration: 1.15,
          stagger: 0.085,
        })
        .from(
          `${scope} .hero-capsule-anim`,
          {
            scale: 0.86,
            opacity: 0,
            y: 24,
            duration: 1.0,
            ease: 'power3.out',
          },
          '-=0.72'
        )
        .from(
          [`${scope} .hero-meta-anim`, '.hero-scroll-hint'],
          {
            y: 18,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
          },
          '-=0.68'
        );

      // Gentle ambient float on visible capsule grid
      gsap.to(`${scope} .hero-capsule-anim`, {
        y: -7,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.2,
      });

      // Scroll-driven reveal blocks
      gsap.utils.toArray('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 42,
          opacity: 0,
          duration: 0.96,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Staggered cards inside reveal groups
      gsap.utils.toArray('.reveal-stagger').forEach((group) => {
        const children = group.querySelectorAll('.stagger-item');
        if (!children.length) return;
        gsap.from(children, {
          y: 34,
          opacity: 0,
          duration: 0.84,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // Subtle parallax on poster collage strip
      gsap.to('.poster-strip-img', {
        y: -26,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: '.poster-strip-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, mainRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [revealStarted]);

  // Smooth re-entry animation when filtering posters
  useEffect(() => {
    if (!revealStarted || !posterGridRef.current) return;
    const cards = posterGridRef.current.querySelectorAll('.poster-card');
    gsap.fromTo(
      cards,
      { y: 20, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out', overwrite: 'auto' }
    );
  }, [activePosterCat, revealStarted]);

  return (
    <div id="top" ref={mainRef}>
      {/* Authentic burgundy marbled damask velvet backdrop */}
      <div className="velvet-backdrop" aria-hidden="true" />
      <div className="velvet-damask-img" aria-hidden="true" />
      <div className="velvet-grain" aria-hidden="true" />

      {/* ~1.0s Animated Velvet Curtain Loader with unhurried transition */}
      {!loaderDone && (
        <Loader
          onRevealStart={() => setRevealStarted(true)}
          onComplete={() => setLoaderDone(true)}
        />
      )}

      {/* Editorial Theme-Matched Navbar */}
      <Navbar onNavigate={scrollToSection} />

      <main>
        {/* ================= HERO ================= */}
        <section className="hero" aria-label="Portfolio 2026 cover">
          <div className="hero-bg-script" aria-hidden="true">
            Portfolio
          </div>

          {/* Desktop & Tablet Horizontal Vector Lockup (Exact Behance Cover) */}
          <div className="hero-composition hero-desktop-only">
            <h1 className="hero-stage" aria-label="Portfolio 2026 — Anshu Yadav, Graphic Designer">
              <img
                src="/images/hero/hero-p.svg"
                alt="P"
                className="hero-piece hero-glyph-anim"
                style={{ left: '0.127%', top: '0%', width: '10.292%', height: '99.643%' }}
                draggable={false}
              />

              <span className="hero-2026 hero-meta-anim">2026</span>

              <img
                src="/images/hero/hero-o-red.svg"
                alt="O"
                className="hero-piece hero-glyph-anim"
                style={{ left: '11.690%', top: '19.8%', width: '10.419%', height: '62.5%' }}
                draggable={false}
              />

              <span className="hero-role-label hero-meta-anim">
                Graphic
                <br />
                Designer
              </span>

              <img
                src="/images/hero/hero-r.svg"
                alt="R"
                className="hero-piece hero-glyph-anim"
                style={{ left: '23.126%', top: '0%', width: '10.419%', height: '100%' }}
                draggable={false}
              />

              <img
                src="/images/hero/hero-t.svg"
                alt="T"
                className="hero-piece hero-glyph-anim"
                style={{ left: '34.435%', top: '0%', width: '10.292%', height: '100%' }}
                draggable={false}
              />

              <img
                src="/images/hero/hero-f.svg"
                alt="F"
                className="hero-piece hero-glyph-anim"
                style={{ left: '46.00%', top: '0%', width: '10.546%', height: '100%' }}
                draggable={false}
              />

              <span className="hero-name-label hero-meta-anim">
                Anshu
                <br />
                Yadav
              </span>

              <img
                src="/images/hero/hero-o-white.svg"
                alt="O"
                className="hero-piece hero-glyph-anim"
                style={{ left: '56.544%', top: '19.8%', width: '10.292%', height: '82.5%' }}
                draggable={false}
              />

              <img
                src="/images/hero/hero-l.svg"
                alt="L"
                className="hero-piece hero-glyph-anim"
                style={{ left: '68.869%', top: '0%', width: '9.657%', height: '100%' }}
                draggable={false}
              />

              <span className="hero-vert-portfolio hero-meta-anim" aria-hidden="true">
                Portfolio
              </span>

              <img
                src="/images/hero/hero-i.svg"
                alt="I"
                className="hero-piece hero-glyph-anim"
                style={{ left: '79.797%', top: '0%', width: '4.447%', height: '100%' }}
                draggable={false}
              />

              {/* Real crisp HTML/CSS 2x5 poster capsule (same real assets as Table of Contents) */}
              <div
                className="hero-piece hero-capsule-grid hero-capsule-anim"
                style={{ left: '85.642%', top: '-0.8%', width: '14.358%', height: '100.8%' }}
                aria-hidden="true"
              >
                {CAPSULE_IMAGES.map((src, i) => (
                  <img key={i} src={src} alt="" draggable={false} />
                ))}
              </div>
            </h1>

            <p className="hero-tagline hero-meta-anim">
              {PROFILE.taglineLine1}
              <br />
              {PROFILE.taglineLine2}
            </p>
          </div>

          {/* Mobile Vertical Editorial Poster Lockup (<= 680px) */}
          <div className="hero-mobile-only" aria-label="Portfolio 2026 — Anshu Yadav">
            <div className="hm-top-meta hero-meta-anim">
              <span>{PROFILE.name}</span>
              <span className="hm-dot">•</span>
              <span>{PROFILE.footerYear}</span>
            </div>

            <div className="hm-word-stack">
              <div className="hm-row">
                <img src="/images/hero/hero-p.svg" alt="P" className="hm-glyph hm-glyph--tall hero-glyph-anim" draggable={false} />
                <img src="/images/hero/hero-o-red.svg" alt="O" className="hm-glyph hm-glyph--red hero-glyph-anim" draggable={false} />
                <img src="/images/hero/hero-r.svg" alt="R" className="hm-glyph hm-glyph--tall hero-glyph-anim" draggable={false} />
                <img src="/images/hero/hero-t.svg" alt="T" className="hm-glyph hm-glyph--tall hero-glyph-anim" draggable={false} />
              </div>

              <div className="hm-row">
                <img src="/images/hero/hero-f.svg" alt="F" className="hm-glyph hm-glyph--tall hero-glyph-anim" draggable={false} />
                <img src="/images/hero/hero-o-white.svg" alt="O" className="hm-glyph hm-glyph--white-o hero-glyph-anim" draggable={false} />
                <div className="hm-l-wrap">
                  <img src="/images/hero/hero-l.svg" alt="L" className="hm-glyph hm-glyph--tall hero-glyph-anim" draggable={false} />
                  <span className="hm-vert-tag hero-meta-anim" aria-hidden="true">Portfolio</span>
                </div>
                <img src="/images/hero/hero-i.svg" alt="I" className="hm-glyph hm-glyph--i hero-glyph-anim" draggable={false} />
              </div>
            </div>

            {/* Real crisp 5x2 horizontal poster capsule */}
            <div className="hm-capsule hero-capsule-anim" aria-hidden="true">
              {CAPSULE_IMAGES.map((src, i) => (
                <img key={i} src={src} alt="" draggable={false} />
              ))}
            </div>

            <p className="hm-role hero-meta-anim">{PROFILE.role}</p>
            <p className="hm-tagline hero-meta-anim">
              {PROFILE.taglineLine1}
              <br />
              {PROFILE.taglineLine2}
            </p>
          </div>

          <button
            type="button"
            className="hero-scroll-hint hero-meta-anim"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About Me"
          >
            <span>Scroll</span>
            <div className="hero-scroll-line" />
          </button>
        </section>

        <div className="section-divider" />

        {/* ================= ABOUT ME ================= */}
        <section id="about" className="section-pad">
          <div className="container">
            <div className="about-grid">
              <div className="about-photo-frame reveal-block">
                <img src="/images/portrait.webp" alt="Portrait of Anshu Yadav, Graphic Designer" />
                <div className="about-photo-badge">
                  <span>{PROFILE.name}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <span className="nav-status-dot" aria-hidden="true" />
                    Available for projects
                  </span>
                </div>
              </div>

              <div className="about-copy reveal-block">
                <div className="about-heading-lockup">
                  <h2>ABOUT ME</h2>
                  <span className="about-hello">Hello !</span>
                </div>

                <p className="about-intro">
                  I&apos;m <span className="script-inline">{PROFILE.firstName}.</span>
                  <br />A <span className="script-inline">Graphic Designer</span>
                  <br />
                  based in {PROFILE.location}
                  <br />
                  <br />
                  Here you can see some of my latest designs &amp; projects.
                </p>

                <div className="tool-dock reveal-stagger">
                  {PROFILE.tools.map((t) => (
                    <div key={t.name} className="tool-chip stagger-item">
                      <img src={t.icon} alt={t.alt} className="real-tool-icon" />
                      <span>{t.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= EDUCATION / EXPERIENCE / CONTACT / SKILLS ================= */}
        <section className="section-pad" style={{ paddingTop: 24 }}>
          <div className="container">
            <div className="info-grid reveal-stagger">
              <div className="info-block stagger-item">
                <h3>
                  <em>Education</em>
                </h3>
                {PROFILE.education.map((edu) => (
                  <div key={edu.title} className="info-item">
                    <div className="info-item-title">{edu.title}</div>
                    <div className="info-item-sub">({edu.institution})</div>
                    <div className="info-item-date">{edu.period}</div>
                  </div>
                ))}
              </div>

              <div className="info-block stagger-item">
                <h3>
                  <em>Experiences</em>
                </h3>
                {PROFILE.experiences.map((exp) => (
                  <div key={exp.role} className="info-item">
                    <div className="info-item-title">
                      {exp.role}{' '}
                      <span style={{ color: 'var(--ink-muted)', fontStyle: 'italic', fontWeight: 400 }}>
                        ({exp.tag})
                      </span>
                    </div>
                    <div className="info-item-date">{exp.period}</div>
                  </div>
                ))}
              </div>

              <div className="info-block stagger-item">
                <h3>
                  <em>Contact</em>
                </h3>
                <div className="contact-list">
                  {PROFILE.contacts.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.external ? '_blank' : undefined}
                      rel={c.external ? 'noreferrer' : undefined}
                      className="contact-row"
                    >
                      <span className="real-contact-icon-wrap">
                        <img src={c.icon} alt={c.alt} className="real-contact-icon" />
                      </span>
                      <span>{c.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="info-block stagger-item">
                <h3>
                  <em>Technical Skills</em>
                </h3>
                <div className="skills-row">
                  {PROFILE.tools.map((t) => (
                    <div key={t.name} className="skill-icon-tile" title={t.name}>
                      <img src={t.icon} alt={t.alt} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ================= TABLE OF CONTENTS ================= */}
        <section className="section-pad toc-section">
          <div className="container reveal-block">
            <div className="toc-heading-wrap">
              <div className="toc-title-box">
                <span className="toc-script">Table Of</span>
                <h2 className="toc-display">Contents</h2>
              </div>

              <div className="toc-capsule" aria-hidden="true">
                {CAPSULE_IMAGES.map((src, i) => (
                  <img key={i} src={src} alt="" />
                ))}
              </div>
            </div>

            <div className="toc-pills reveal-stagger">
              {TOC_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="toc-pill stagger-item"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ================= LOGOFOLIO ================= */}
        <section id="logos" className="section-pad">
          <div className="chapter-banner reveal-block">
            <div className="chapter-lockup">
              <h2 className="chapter-word">LOGO</h2>
              <span className="chapter-script chapter-script--overlap-br">Design</span>
              <p className="chapter-sub">Logofolio</p>
            </div>
          </div>

          <div className="container">
            <div className="logo-intro reveal-block">
              <h3 className="serif-title">Logofolio</h3>
              <p className="body-copy">
                A curated collection of logo designs created through experimentation with shapes,
                typography, symbols and visual concepts. Each logo explores a different creative
                direction, translating ideas into distinctive marks that communicate a brand&apos;s
                personality, purpose and identity. From minimal symbols to expressive wordmarks,
                every design reflects my approach to thoughtful and meaningful visual design.
              </p>
            </div>

            <div className="logo-pair-list">
              {LOGOS.map((logo) => {
                const pairItems = [
                  { src: logo.mark, title: `${logo.brand} — Primary Mark`, alt: `${logo.brand} logo mark` },
                  { src: logo.mockup, title: `${logo.brand} — Real-World Mockup`, alt: `${logo.brand} mockup` },
                ];
                return (
                  <div key={logo.brand} className={`logo-pair reveal-block ${logo.reversed ? 'is-reversed' : ''}`}>
                    <div className="logo-pair-card logo-pair-card--mark">
                      <button
                        type="button"
                        className="logo-square"
                        onClick={() => openLightbox(pairItems, 0)}
                        aria-label={`View ${logo.brand} mark`}
                      >
                        <img src={logo.mark} alt={`${logo.brand} primary logo mark`} loading="lazy" />
                      </button>
                      <div className="logo-meta">
                        <span>{logo.index}</span>
                      </div>
                    </div>

                    <div className="logo-pair-card logo-pair-card--mockup">
                      <button
                        type="button"
                        className="logo-square"
                        onClick={() => openLightbox(pairItems, 1)}
                        aria-label={`View ${logo.brand} mockup`}
                      >
                        <img src={logo.mockup} alt={`${logo.brand} application mockup`} loading="lazy" />
                      </button>
                      <div className="logo-meta" style={{ justifyContent: 'flex-end' }}>
                        <span className="logo-meta-brand">{logo.brand}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ================= BRAND IDENTITY ================= */}
        <section id="branding" className="section-pad">
          <div className="chapter-banner reveal-block">
            <div className="chapter-lockup">
              <h2 className="chapter-word">BRAND</h2>
              <span className="chapter-script chapter-script--overlap-br">Identity</span>
              <p className="chapter-sub">Brand Identity</p>
            </div>
          </div>

          <div className="container">
            {BRAND_PROJECTS.map((brand) => (
              <div key={brand.id} className="case-study">
                <div className="case-header reveal-block">
                  <div>
                    <h3 className="case-wordmark">{brand.title}</h3>
                    <p className="case-wordmark-sub">{brand.subtitle}</p>
                  </div>
                  <img
                    src={brand.symbolImg}
                    alt={`${brand.title} emblem`}
                    style={{ width: 54, height: 54, objectFit: 'contain', borderRadius: 12 }}
                  />
                </div>

                <div className="case-split reveal-block">
                  <div>
                    <div className="case-copy-block">
                      <h4 className="serif-title">Project Goal</h4>
                      <p className="body-copy">{brand.goal}</p>
                    </div>
                    <div className="case-copy-block">
                      <h4 className="serif-title">Design Decision</h4>
                      <p className="body-copy">{brand.decision}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="case-hero-img"
                    onClick={() =>
                      openLightbox([{ src: brand.heroImg, title: brand.title, alt: brand.heroAlt }], 0)
                    }
                  >
                    <img src={brand.heroImg} alt={brand.heroAlt} loading="lazy" />
                  </button>
                </div>

                <div className="trio-showcase reveal-stagger">
                  {brand.trio.map((item, i) => (
                    <button
                      key={item.src}
                      type="button"
                      className={`trio-card stagger-item ${
                        i === 0 ? 'trio-card--left' : i === 1 ? 'trio-card--center' : 'trio-card--right'
                      }`}
                      onClick={() => openLightbox(brand.trio, i)}
                    >
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    </button>
                  ))}
                </div>

                <div className="concept-split reveal-block">
                  <div className="concept-col">
                    <span className="concept-label">{brand.symbolLabel}</span>
                    <div className="concept-visual">
                      <img src={brand.symbolImg} alt={`${brand.title} symbol`} loading="lazy" />
                    </div>
                    <h5 style={{ fontWeight: 700, fontSize: '1.05rem' }}>Concept :</h5>
                    <p className="body-copy" style={{ fontSize: '0.9rem', maxWidth: 360 }}>
                      {brand.symbolConcept}
                    </p>
                  </div>

                  <div className="concept-col">
                    <span className="concept-label">Typography</span>
                    <div className="concept-visual">
                      <img src={brand.typoImg} alt={`${brand.title} typography`} loading="lazy" />
                    </div>
                    <h5 style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                      Concept :{' '}
                      <span style={{ color: 'var(--ink-dim)', fontWeight: 400, fontSize: '0.82rem' }}>
                        ({brand.fontNote})
                      </span>
                    </h5>
                    <p className="body-copy" style={{ fontSize: '0.9rem', maxWidth: 360 }}>
                      {brand.typoConcept}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="brand-sheet reveal-block"
                  style={{ width: '100%' }}
                  onClick={() =>
                    openLightbox(
                      [{ src: brand.collageImg, title: `${brand.title} — Visual System`, alt: brand.collageAlt }],
                      0
                    )
                  }
                >
                  <img src={brand.collageImg} alt={brand.collageAlt} loading="lazy" />
                </button>

                <div className="story-row reveal-stagger">
                  {brand.stories.map((story, idx) => (
                    <button
                      key={story.src}
                      type="button"
                      className="story-card stagger-item"
                      onClick={() => openLightbox(brand.stories, idx)}
                    >
                      <img src={story.src} alt={story.alt} loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* ================= POSTERS ================= */}
        <section id="posters" className="section-pad">
          <div className="chapter-banner reveal-block">
            <div className="chapter-lockup">
              <span className="chapter-script chapter-script--overlap-tl">Some of</span>
              <h2 className="chapter-word">POSTERS</h2>
              <p className="chapter-sub">Poster Design</p>
            </div>
          </div>

          <div className="container">
            <div className="poster-strip-wrap">
              <img
                src="/images/posters-collage-strip.webp"
                alt="Curated collage of automotive, Y2K, cultural and metaphoric posters"
                className="poster-strip-img"
                loading="lazy"
              />
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter posters by series">
              {POSTER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activePosterCat === cat.id}
                  className={`filter-pill ${activePosterCat === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActivePosterCat(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div ref={posterGridRef} className="poster-grid">
              {filteredPosters.map((poster, idx) => (
                <button
                  key={poster.src}
                  type="button"
                  className="poster-card"
                  onClick={() => openLightbox(filteredPosters, idx)}
                  aria-label={`Inspect ${poster.title} poster`}
                >
                  <img src={poster.src} alt={poster.title} loading="lazy" />
                  <div className="poster-overlay">
                    <span className="poster-tag">{poster.categoryLabel}</span>
                    <span className="poster-title">{poster.title}</span>
                  </div>
                </button>
              ))}
            </div>

            {activeConcept ? (
              <div className="reveal-block">
                <div className="metaphoric-concept">
                  <h4>{activeConcept.label} — Concept :</h4>
                  <p className="body-copy">{activeConcept.text}</p>
                </div>
                <button
                  type="button"
                  className="poster-mockup-banner"
                  style={{ width: '100%' }}
                  onClick={() =>
                    openLightbox(
                      [{ src: activeConcept.mockup, title: `${activeConcept.label} Mockup`, alt: activeConcept.mockupAlt }],
                      0
                    )
                  }
                >
                  <img src={activeConcept.mockup} alt={activeConcept.mockupAlt} loading="lazy" />
                </button>
              </div>
            ) : (
              <div className="reveal-block" style={{ marginTop: 48 }}>
                <div className="metaphoric-concept" style={{ marginBottom: 24 }}>
                  <h4>Curated Mockups &amp; Wall Displays</h4>
                  <p className="body-copy">
                    From high-octane automotive grids to Y2K editorial zines, Devanagari cultural
                    art and surreal metaphoric visuals — switch tabs above to read each concept and
                    click any artwork to inspect up close.
                  </p>
                </div>
                <div className="logo-pair" style={{ gap: 22 }}>
                  {POSTER_CONCEPTS.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      className="logo-square"
                      style={{ aspectRatio: '16 / 11' }}
                      onClick={() =>
                        openLightbox(
                          POSTER_CONCEPTS.map((pc) => ({ src: pc.mockup, title: `${pc.label} Display`, alt: pc.mockupAlt })),
                          idx
                        )
                      }
                    >
                      <img src={c.mockup} alt={c.mockupAlt} loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="section-divider" />

        {/* ================= SOCIAL MEDIA CAROUSELS ================= */}
        <section id="carousels" className="section-pad">
          <div className="chapter-banner reveal-block">
            <div className="chapter-lockup">
              <h2 className="chapter-word">CAROUSEL</h2>
              <span className="chapter-script chapter-script--overlap-br">Social Media</span>
              <p className="chapter-sub">Social Media Carousel</p>
            </div>
          </div>

          <div className="container">
            {CAROUSEL_PROJECTS.map((project) => (
              <CarouselShowcase
                key={project.id}
                project={project}
                onOpenLightbox={openLightbox}
              />
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* ================= THANK YOU / FOOTER ================= */}
        <footer id="contact" className="footer-section">
          <div className="reveal-block" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="thank-lockup">
              <span className="thank-script">Thank you</span>
              <span className="thank-side-meta-top">For watching</span>
              <h2 className="thank-main">THANK YOU !</h2>
              <span className="thank-year">{PROFILE.footerYear}</span>
            </div>

            <button
              type="button"
              className="footer-email-btn"
              onClick={handleCopyEmail}
              title="Click to copy email address"
            >
              {copied ? (
                <Check size={16} color="#2bd576" />
              ) : (
                <img src="/images/icons/gmail.svg" alt="" style={{ width: 18, height: 18 }} />
              )}
              <span>{copied ? 'Email copied to clipboard!' : PROFILE.email}</span>
              {!copied && <Copy size={14} style={{ opacity: 0.6 }} />}
            </button>

            <div className="footer-socials">
              <a href={`mailto:${PROFILE.email}`} className="pill-btn pill-btn--solid">
                <img src="/images/icons/gmail.svg" alt="" className="btn-brand-icon" />
                Send an Email
              </a>
              <a href={PROFILE.instagramUrl} target="_blank" rel="noreferrer" className="pill-btn">
                <img src="/images/icons/instagram.svg" alt="" className="btn-brand-icon" />
                Instagram
              </a>
              <a href={PROFILE.phoneHref} target="_blank" rel="noreferrer" className="pill-btn">
                <img src="/images/icons/whatsapp.svg" alt="" className="btn-brand-icon" />
                WhatsApp
              </a>
              <a href={PROFILE.behanceUrl} target="_blank" rel="noreferrer" className="pill-btn">
                <img src="/images/icons/behance.svg" alt="" className="btn-brand-icon" />
                Behance
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {PROFILE.footerYear} {PROFILE.name}. All rights reserved.</span>
            <span>Graphic Design &amp; Branding · India</span>
          </div>
        </footer>
      </main>

      <Lightbox
        items={lightbox.items}
        index={lightbox.index}
        onClose={closeLightbox}
        onChange={(nextIdx) => setLightbox((prev) => ({ ...prev, index: nextIdx }))}
      />
    </div>
  );
}
