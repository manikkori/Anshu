import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Loader({ onRevealStart, onComplete }) {
  const topPanelRef = useRef(null);
  const bottomPanelRef = useRef(null);
  const innerRef = useRef(null);
  const lineRef = useRef(null);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  });

  // Run strictly ONCE — never restarts on parent re-renders
  useEffect(() => {
    let revealFired = false;

    const tl = gsap.timeline({
      onComplete: () => {
        onCompleteRef.current?.();
      },
    });

    tl.fromTo(
      '.loader-eyebrow',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' },
      0.04
    )
      .fromTo(
        '.loader-name',
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.56, ease: 'power4.out' },
        0.08
      )
      .fromTo(
        '.loader-script-accent',
        { opacity: 0, x: -12, y: 8 },
        { opacity: 1, x: 0, y: 0, duration: 0.62, ease: 'power3.out' },
        0.22
      )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.82, ease: 'power3.inOut' },
        0.12
      )
      .fromTo(
        '.loader-year',
        { opacity: 0 },
        { opacity: 1, duration: 0.36, ease: 'power2.out' },
        0.38
      )
      .to(
        innerRef.current,
        {
          opacity: 0,
          y: -18,
          duration: 0.28,
          ease: 'power2.inOut',
        },
        0.96
      )
      .to(
        topPanelRef.current,
        {
          yPercent: -102,
          duration: 0.76,
          ease: 'power4.inOut',
        },
        1.1
      )
      .to(
        bottomPanelRef.current,
        {
          yPercent: 102,
          duration: 0.76,
          ease: 'power4.inOut',
        },
        1.1
      )
      .call(
        () => {
          if (!revealFired) {
            revealFired = true;
            onRevealStartRef.current?.();
          }
        },
        null,
        1.22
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
        <span className="loader-eyebrow">Graphic Designer</span>

        <div className="loader-lockup">
          <span className="loader-name">ANSHU</span>
          <span className="loader-script-accent">Portfolio</span>
        </div>

        <div className="loader-rule">
          <div ref={lineRef} className="loader-rule-fill" />
        </div>

        <span className="loader-year">2026</span>
      </div>
    </div>
  );
}
