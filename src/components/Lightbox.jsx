import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onChange }) {
  const isOpen = index !== null && items && items[index];

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChange((index + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChange((index - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, index, items, onClose, onChange]);

  if (!isOpen) return null;

  const current = items[index];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title || current.alt || 'Artwork preview'}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        aria-label="Close preview"
        onClick={onClose}
      >
        <X size={20} />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox-nav lightbox-nav--prev"
            aria-label="Previous item"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + items.length) % items.length);
            }}
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-nav--next"
            aria-label="Next item"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % items.length);
            }}
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <img src={current.src} alt={current.alt || current.title} className="lightbox-img" />
        <div className="lightbox-caption">
          <span>{current.title || current.alt}</span>
          {items.length > 1 && (
            <span style={{ color: 'var(--ink-dim)' }}>
              {index + 1} / {items.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
