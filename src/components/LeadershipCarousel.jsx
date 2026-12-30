import { useEffect, useRef, useState } from 'react';
import { LEADERSHIP } from '../data/siteData';

const INTERVAL_MS = 4000;

export default function LeadershipCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [liveMsg, setLiveMsg] = useState('');
  const rootRef = useRef(null);
  const holdsRef = useRef(new Set());

  const pad = (n) => (n < 10 ? `0${n}` : String(n));

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const holds = holdsRef.current;
    const sync = () => setPaused(holds.size > 0);
    const hold = (r) => {
      holds.add(r);
      sync();
    };
    const release = (r) => {
      holds.delete(r);
      sync();
    };

    const onVis = () => (document.hidden ? hold('hidden') : release('hidden'));
    document.addEventListener('visibilitychange', onVis);
    onVis();

    let io;
    if ('IntersectionObserver' in window) {
      hold('offscreen');
      io = new IntersectionObserver(
        (entries) => {
          if (entries[entries.length - 1].isIntersecting) release('offscreen');
          else hold('offscreen');
        },
        { threshold: 0.25 }
      );
      io.observe(root);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVis);
      if (io) io.disconnect();
    };
  }, []);

  const show = (index, announce = false) => {
    const next = (index + LEADERSHIP.length) % LEADERSHIP.length;
    setCurrent(next);
    if (announce) {
      const p = LEADERSHIP[next];
      setLiveMsg(`${next + 1} of ${LEADERSHIP.length}: ${p.name}, ${p.role}`);
    }
  };

  const onAnimEnd = (e) => {
    if (e.animationName !== 'lead-progress') return;
    if (paused || reducedMotion) return;
    show(current + 1, false);
  };

  const setHold = (reason, active) => {
    if (active) holdsRef.current.add(reason);
    else holdsRef.current.delete(reason);
    setPaused(holdsRef.current.size > 0);
  };

  return (
    <div
      ref={rootRef}
      className={`lead rv in is-ready${!reducedMotion ? ' is-playing' : ' is-static'}${paused ? ' is-paused' : ''}`}
      id="leadership"
      role="region"
      aria-roledescription="carousel"
      aria-label="Roshani Technologies leadership"
      style={{ '--d': '.15s', '--lead-interval': `${INTERVAL_MS}ms` }}
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          show(current + (e.key === 'ArrowRight' ? 1 : -1), true);
        }
      }}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) setHold('focus', true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHold('focus', false);
      }}
    >
      <div
        className="lead-frame"
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') setHold('hover', true);
        }}
        onPointerLeave={() => setHold('hover', false)}
      >
        {LEADERSHIP.map((person, idx) => (
          <figure
            key={person.name}
            className={`lead-slide${person.creamBg ? ' lead-slide--cream' : ''}${idx === current ? ' is-active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${LEADERSHIP.length}: ${person.name}, ${person.role}`}
            aria-hidden={idx !== current ? 'true' : undefined}
          >
            <img
              src={person.image}
              width="433"
              height="577"
              alt={person.alt}
              decoding={idx === 0 ? 'sync' : 'async'}
              loading="eager"
            />
            <figcaption className="lead-info">
              <span className="lead-name">{person.name}</span>
              <span className="lead-role">{person.role}</span>
              <span className="lead-desc">{person.description}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="lead-segs">
        {LEADERSHIP.map((person, idx) => (
          <button
            key={person.name}
            type="button"
            className={`lead-seg${idx === current ? ' is-active' : ''}`}
            aria-label={`Show ${person.name}, ${person.role}`}
            aria-current={idx === current ? 'true' : undefined}
            onClick={() => show(idx, true)}
            onAnimationEnd={idx === current ? onAnimEnd : undefined}
          >
            <i />
          </button>
        ))}
      </div>

      <div className="lead-bar">
        <span className="lead-count" aria-hidden="true">
          <b>{pad(current + 1)}</b> / {pad(LEADERSHIP.length)}
        </span>
        <span className="lead-ctrls">
          <button
            type="button"
            className="lead-btn lead-prev"
            aria-label="Previous leader"
            onClick={() => show(current - 1, true)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="lead-btn lead-next"
            aria-label="Next leader"
            onClick={() => show(current + 1, true)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </span>
      </div>

      <p className="lead-live" aria-live="polite" aria-atomic="true">
        {liveMsg}
      </p>
    </div>
  );
}
