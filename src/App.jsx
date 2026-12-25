import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, ExternalLink } from 'lucide-react';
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

function FigmaMark({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 57" fill="none" aria-hidden="true">
      <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
      <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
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

  // Hero entrance + ScrollTrigger reveals (runs after loader finishes for crisp transition)
  useEffect(() => {
    if (!loaded) return;

    const ctx = gsap.context(() => {
      // Hero cute spring-in entrance
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.hero-letter', {
          y: 72,
          opacity: 0,
          rotateX: -35,
          duration: 0.72,
          stagger: 0.042,
        })
        .from(
          '.hero-capsule',
          {
            scale: 0.76,
            opacity: 0,
            duration: 0.68,
            ease: 'back.out(1.6)',
          },
          '-=0.45'
        )
        .from(
          '.hero-meta-anim',
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          '-=0.42'
        );

      // Gentle ambient float on hero capsule
      gsap.to('.hero-capsule', {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-driven reveal blocks
      gsap.utils.toArray('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 38,
          opacity: 0,
          duration: 0.8,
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
          y: 30,
          opacity: 0,
          duration: 0.68,
          stagger: 0.085,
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
  }, [loaded]);

  // Cute re-entry animation when filtering posters
  useEffect(() => {
    if (!loaded || !posterGridRef.current) return;
    const cards = posterGridRef.current.querySelectorAll('.poster-card');
    gsap.fromTo(
      cards,
      { y: 20, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.42, stagger: 0.032, ease: 'power3.out', overwrite: 'auto' }
    );
  }, [activePosterCat, loaded]);

  return (
    <div id="top" ref={mainRef}>
      {/* Fixed deep burgundy marbled velvet backdrop */}
      <div className="velvet-backdrop" aria-hidden="true" />
      <div className="velvet-pattern" aria-hidden="true" />
      <div className="velvet-grain" aria-hidden="true" />

      {/* 0.7s Animated Curtain Loader */}
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      {/* Floating Glass Navbar */}
      <Navbar onNavigate={scrollToSection} />

      <main>
        {/* ================= HERO ================= */}
        <section className="hero" aria-label="Introduction">
          <div className="hero-bg-script" aria-hidden="true">
            Portfolio
          </div>

          <div className="hero-wordmark-wrap">
            <h1 className="hero-wordmark" aria-label="Portfolio 2026 by Anshu Yadav">
              <span className="hero-letter">P</span>

              <span className="hero-slot-red hero-letter">
                <span className="hero-slot-meta hero-slot-meta--top">{PROFILE.year}</span>
                <span className="hero-letter--red">O</span>
                <span className="hero-slot-meta hero-slot-meta--bottom">
                  Graphic
                  <br />
                  Designer
                </span>
              </span>

              <span className="hero-letter">R</span>
              <span className="hero-letter">T</span>
              <span className="hero-letter">F</span>
              <span className="hero-letter" style={{ position: 'relative' }}>
                O
                <span className="hero-author-meta">
                  Anshu
                  <br />
                  Yadav
                </span>
              </span>
              <span className="hero-letter">L</span>
              <span className="hero-letter">I</span>

              <span className="hero-vertical-tag hero-meta-anim" aria-hidden="true">
                Portfolio
              </span>

              <div className="hero-capsule" aria-hidden="true">
                {CAPSULE_IMAGES.map((src, i) => (
                  <img key={i} src={src} alt="" />
                ))}
              </div>
            </h1>
          </div>

          <p className="hero-tagline hero-meta-anim">{PROFILE.tagline}</p>

          <div className="hero-cta-row hero-meta-anim">
            <button
              type="button"
              className="pill-btn pill-btn--solid"
              onClick={() => scrollToSection('posters')}
            >
              Explore Work
              <ArrowUpRight size={16} />
            </button>
            <button
              type="button"
              className="pill-btn"
              onClick={() => scrollToSection('contact')}
            >
              Get in Touch
            </button>
          </div>

          <div className="hero-scroll-hint hero-meta-anim" aria-hidden="true">
            <span>Scroll</span>
            <div className="hero-scroll-line" />
          </div>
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
                      <span className={`tool-icon ${t.cls}`}>
                        {t.code === 'Fg' ? <FigmaMark size={16} /> : t.code}
                      </span>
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
                  <a href={PROFILE.behanceUrl} target="_blank" rel="noreferrer" className="contact-row">
                    <span className="contact-badge contact-badge--be">Bē</span>
                    <span>{PROFILE.behanceLabel}</span>
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="contact-row">
                    <span className="contact-badge contact-badge--mail">
                      <Mail size={18} />
                    </span>
                    <span>{PROFILE.email}</span>
                  </a>
                  <a href={PROFILE.phoneHref} target="_blank" rel="noreferrer" className="contact-row">
                    <span className="contact-badge contact-badge--wa">
                      <MessageCircle size={18} />
                    </span>
                    <span>{PROFILE.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="info-block stagger-item">
                <h3>
                  <em>Technical Skills</em>
                </h3>
                <div className="skills-row">
                  {PROFILE.tools.map((t) => (
                    <div
                      key={t.name}
                      className="skill-square"
                      title={t.name}
                      style={{
                        background: t.bg,
                        color: t.fg,
                        border: `1px solid ${t.border}`,
                      }}
                    >
                      {t.code === 'Fg' ? <FigmaMark size={26} /> : t.code}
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

                {/* 3-card lifestyle showcase */}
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

                {/* Symbol & Typography breakdown */}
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

                {/* Moodboard Collage */}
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

                {/* Social Story Trio */}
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
              <span className="thank-year">{PROFILE.year}</span>
              <span className="thank-side-meta-bottom">See you next year</span>
            </div>

            <button
              type="button"
              className="footer-email-btn"
              onClick={handleCopyEmail}
              title="Click to copy email address"
            >
              {copied ? <Check size={16} color="#2bd576" /> : <Copy size={16} />}
              <span>{copied ? 'Email copied to clipboard!' : PROFILE.email}</span>
            </button>

            <div className="footer-socials">
              <a href={`mailto:${PROFILE.email}`} className="pill-btn pill-btn--solid">
                <Mail size={16} />
                Send an Email
              </a>
              <a href={PROFILE.phoneHref} target="_blank" rel="noreferrer" className="pill-btn">
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a href={PROFILE.behanceUrl} target="_blank" rel="noreferrer" className="pill-btn">
                Behance
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {PROFILE.year} {PROFILE.name}. All rights reserved.</span>
            <span>Crafted with curiosity, creativity &amp; React + GSAP</span>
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
