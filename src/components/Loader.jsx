import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Loader({ onRevealStart, onComplete }) {
  const topPanelRef = useRef(null);
  const bottomPanelRef = useRef(null);
  const innerRef = useRef(null);
  const fillRef = useRef(null);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  });

  // Run strictly ONCE — never restarts when parent state updates
  useEffect(() => {
    let revealFired = false;
    const counter = { val: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        onCompleteRef.current?.();
      },
    });

    tl.fromTo(
      innerRef.current,
      { opacity: 0, y: 16, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' },
      0
    )
      .to(
        counter,
        {
          val: 100,
          duration: 0.84,
          ease: 'power2.inOut',
          onUpdate: () => setPct(Math.round(counter.val)),
        },
        0.06
      )
      .to(
        fillRef.current,
        {
          width: '100%',
          duration: 0.84,
          ease: 'power2.inOut',
        },
        0.06
      )
      .to(
        innerRef.current,
        {
          opacity: 0,
          y: -16,
          scale: 1.03,
          duration: 0.22,
          ease: 'power2.inOut',
        },
        0.88
      )
      .to(
        topPanelRef.current,
        {
          yPercent: -102,
          duration: 0.68,
          ease: 'power4.inOut',
        },
        1.0
      )
      .to(
        bottomPanelRef.current,
        {
          yPercent: 102,
          duration: 0.68,
          ease: 'power4.inOut',
        },
        1.0
      )
      .call(
        () => {
          if (!revealFired) {
            revealFired = true;
            onRevealStartRef.current?.();
          }
        },
        null,
        1.14
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="loader-root" aria-hidden="true">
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
