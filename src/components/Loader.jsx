import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function Loader() {
  const { pathname, search } = useLocation();
  const skip =
    pathname !== '/' ||
    new URLSearchParams(search).get('skipLoader') === '1' ||
    (typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const [visible, setVisible] = useState(!skip);
  const [out, setOut] = useState(false);
  const ldRef = useRef(null);
  const lpRef = useRef(null);
  const frontRef = useRef(null);
  const backRef = useRef(null);

  useEffect(() => {
    if (skip) {
      document.body.classList.remove('ld');
      return;
    }

    document.body.classList.add('ld');
    let rafId = 0;
    let outTimer = 0;
    let cancelled = false;
    let loaded = document.readyState === 'complete';
    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener('load', onLoad);

    const buildWave = (pct, phase, amp) => {
      const yBase = 215 - (pct / 100) * 205;
      let d = `M 0 220 L 0 ${yBase.toFixed(1)}`;
      for (let x = 0; x <= 900; x += 30) {
        const y = yBase + Math.sin((x / 900) * Math.PI * 5 + phase) * amp;
        d += ` L ${x} ${y.toFixed(1)}`;
      }
      return `${d} L 900 220 Z`;
    };

    const t0 = performance.now();
    const step = (t) => {
      if (cancelled) return;
      const p = Math.min((t - t0) / 14, loaded ? 100 : 90);
      const clamped = Math.max(0, p);
      if (lpRef.current) lpRef.current.textContent = String(Math.round(clamped));
      if (ldRef.current) ldRef.current.style.setProperty('--p', `${clamped}%`);

      if (frontRef.current && backRef.current) {
        const phase = (t - t0) * 0.0055;
        const amp = clamped >= 99 ? 0 : 10 * (1 - clamped / 130);
        frontRef.current.setAttribute('d', buildWave(clamped, phase, amp));
        backRef.current.setAttribute('d', buildWave(clamped, -phase * 0.8 + 1.4, amp * 1.15));
      }

      if (p >= 100) {
        setOut(true);
        document.body.classList.remove('ld');
        outTimer = window.setTimeout(() => {
          if (!cancelled) setVisible(false);
        }, 1050);
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(outTimer);
      window.removeEventListener('load', onLoad);
      document.body.classList.remove('ld');
    };
  }, [skip]);

  if (!visible) return null;

  return (
    <div id="ld" ref={ldRef} className={out ? 'out' : ''} role="status" aria-label="Loading">
      <svg className="ld-svg" viewBox="0 0 900 220" aria-hidden="true">
        <defs>
          <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C96B50" />
            <stop offset="100%" stopColor="#18382B" />
          </linearGradient>
          <clipPath id="ldTextClip">
            <text
              x="50%"
              y="56%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="168"
              fontWeight="700"
              letterSpacing="-6"
            >
              ROSHANI
            </text>
          </clipPath>
        </defs>
        <text
          x="50%"
          y="56%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="168"
          fontWeight="700"
          letterSpacing="-6"
          fill="none"
          stroke="rgba(24,56,43,0.22)"
          strokeWidth="2"
        >
          ROSHANI
        </text>
        <g clipPath="url(#ldTextClip)">
          <path ref={backRef} id="ldWaveBack" fill="rgba(201,107,80,0.32)" />
          <path ref={frontRef} id="ldWaveFront" fill="url(#waterGrad)" />
        </g>
      </svg>
      <div className="ld-p">
        loading... <b ref={lpRef} id="lp">0</b>%
      </div>
      <div className="ld-b" />
    </div>
  );
}
