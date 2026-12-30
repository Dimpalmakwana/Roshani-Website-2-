import { useEffect, useRef, useState } from 'react';

export default function CustomChrome() {
  const barRef = useRef(null);
  const curRef = useRef(null);
  const crRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.width = `${h > 0 ? (y / h) * 100 : 0}%`;
      }
      setShowTop(y > 600);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const cur = curRef.current;
    const cr = crRef.current;
    if (!cur || !cr) return;

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cur.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    };

    const onOver = (e) => {
      const hover = e.target.closest('a, button, summary, input, select, textarea, [tabindex="0"]');
      cr.classList.toggle('h', Boolean(hover));
    };

    const loop = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      cr.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
    };
  }, []);

  return (
    <>
      <div id="bar" ref={barRef} />
      <div id="cur" ref={curRef} />
      <div id="cr" ref={crRef}><i /></div>
      <button
        id="top"
        type="button"
        className={showTop ? 'v' : ''}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </>
  );
}
