import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Loader({ onRevealStart, onComplete }) {
  const rootRef = useRef(null);
  const topPanelRef = useRef(null);
  const bottomPanelRef = useRef(null);
  const innerRef = useRef(null);
  const fillRef = useRef(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      },
    });

    // Smooth ~1.0s loading progress followed by an unhurried velvet curtain reveal
    tl.fromTo(
      innerRef.current,
      { opacity: 0, y: 16, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'power3.out' },
      0
    )
      .to(
        counter,
        {
          val: 100,
          duration: 0.86,
          ease: 'power2.inOut',
          onUpdate: () => setPct(Math.round(counter.val)),
        },
        0.08
      )
      .to(
        fillRef.current,
        {
          width: '100%',
          duration: 0.86,
          ease: 'power2.inOut',
        },
        0.08
      )
      .to(
        innerRef.current,
        {
          opacity: 0,
          y: -18,
          scale: 1.03,
          duration: 0.28,
          ease: 'power2.inOut',
        },
        0.92
      )
      .call(() => onRevealStart?.(), null, 1.05)
      .to(
        topPanelRef.current,
        {
          yPercent: -102,
          duration: 0.72,
          ease: 'power4.inOut',
        },
        1.02
      )
      .to(
        bottomPanelRef.current,
        {
          yPercent: 102,
          duration: 0.72,
          ease: 'power4.inOut',
        },
        1.02
      );

    return () => {
      tl.kill();
    };
  }, [onRevealStart, onComplete]);

  return (
    <div ref={rootRef} className="loader-root" aria-hidden="true">
      <div ref={topPanelRef} className="loader-panel loader-panel--top" />
      <div ref={bottomPanelRef} className="loader-panel loader-panel--bottom" />

      <div ref={innerRef} className="loader-inner">
        <div className="loader-mark">
          <span className="loader-letters">
            AY<span className="loader-dot">.</span>
          </span>
        </div>

        <div className="loader-bar-wrap">
          <div className="loader-track">
            <div ref={fillRef} className="loader-fill" />
          </div>
          <span className="loader-pct">{String(pct).padStart(2, '0')}%</span>
        </div>
      </div>
    </div>
  );
}
