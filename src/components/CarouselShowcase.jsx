import { useState } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, SlidersHorizontal } from 'lucide-react';

export default function CarouselShowcase({ project, onOpenLightbox }) {
  const [view, setView] = useState('grid'); // 'grid' | 'deck'
  const [page, setPage] = useState(0);

  // Split 6 slides into 2 desktop pages of 3
  const pages = [project.slides.slice(0, 3), project.slides.slice(3, 6)];

  return (
    <article className="carousel-project reveal-block">
      <div className="carousel-head">
        <p className="carousel-eyebrow">{project.eyebrow}</p>
        <h3 className="serif-title" style={{ marginBottom: 12 }}>
          {project.title}
        </h3>
        <div className="section-divider" style={{ marginBottom: 20 }} />
        <p className="body-copy" style={{ maxWidth: 680 }}>
          {project.brief}
        </p>
      </div>

      <div className="carousel-showcase-grid">
        <div className="ig-carousel-frame">
          <div className="interactive-deck">
            <span style={{ fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
              6-Slide Instagram Carousel
            </span>

            <div className="deck-controls">
              <button
                type="button"
                className={`filter-pill ${view === 'grid' ? 'is-active' : ''}`}
                style={{ padding: '7px 14px', fontSize: '0.76rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                onClick={() => setView('grid')}
              >
                <LayoutGrid size={13} /> Grid
              </button>
              <button
                type="button"
                className={`filter-pill ${view === 'deck' ? 'is-active' : ''}`}
                style={{ padding: '7px 14px', fontSize: '0.76rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                onClick={() => setView('deck')}
              >
                <SlidersHorizontal size={13} /> Swipe
              </button>

              {view === 'deck' && (
                <>
                  <button
                    type="button"
                    className="deck-btn"
                    aria-label="Previous carousel slides"
                    onClick={() => setPage((p) => (p === 0 ? pages.length - 1 : p - 1))}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="deck-btn"
                    aria-label="Next carousel slides"
                    onClick={() => setPage((p) => (p + 1) % pages.length)}
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
          </div>

          {view === 'grid' ? (
            <div className="ig-slide-grid">
              {project.slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  className="ig-slide-item"
                  onClick={() => onOpenLightbox(project.slides, idx)}
                >
                  <img src={slide.src} alt={slide.alt} loading="lazy" />
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="deck-viewport">
                <div className="deck-track" style={{ transform: `translateX(-${page * 100}%)` }}>
                  {pages.map((group, pIdx) => (
                    <div key={pIdx} className="deck-slide">
                      {group.map((slide, sIdx) => {
                        const globalIdx = pIdx * 3 + sIdx;
                        return (
                          <button
                            key={slide.src}
                            type="button"
                            className="ig-slide-item"
                            onClick={() => onOpenLightbox(project.slides, globalIdx)}
                          >
                            <img src={slide.src} alt={slide.alt} loading="lazy" />
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div className="deck-dots">
                {pages.map((_, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    aria-label={`Show carousel page ${pIdx + 1}`}
                    className={`deck-dot ${page === pIdx ? 'is-active' : ''}`}
                    onClick={() => setPage(pIdx)}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          className="ig-mockup-wrap"
          onClick={() =>
            onOpenLightbox([{ src: project.mockup, title: `${project.title} — Phone Preview`, alt: project.mockupAlt }], 0)
          }
          aria-label={`Preview ${project.title} phone mockup`}
        >
          <img src={project.mockup} alt={project.mockupAlt} loading="lazy" />
        </button>
      </div>
    </article>
  );
}
