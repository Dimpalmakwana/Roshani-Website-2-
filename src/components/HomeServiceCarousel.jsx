import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HOME_OFFERINGS } from '../data/siteData';

function OfferingGroup({ ariaHidden = false }) {
  return (
    <div className="home-service-group" aria-hidden={ariaHidden ? 'true' : undefined}>
      {HOME_OFFERINGS.map((item) => (
        <article
          key={item.title}
          className="x-card home-service-card"
          tabIndex={ariaHidden ? -1 : 0}
        >
          <div className="home-service-media">
            <img src={item.image} alt={item.alt} loading="lazy" />
            <span className="home-service-badge">{item.badge}</span>
          </div>
          <h3>{item.title}</h3>
          <div className="home-service-meta">
            {item.meta.map(([label, value]) => (
              <div key={label}>
                <small>{label}</small>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <Link
            className="home-service-cta"
            to={item.href}
            tabIndex={ariaHidden ? -1 : 0}
          >
            {item.ctaLabel}
          </Link>
        </article>
      ))}
    </div>
  );
}

export default function HomeServiceCarousel() {
  const tickerRef = useRef(null);
  const originalGroupRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    const ticker = tickerRef.current;
    const track = ticker?.querySelector('.home-service-track');
    const originalGroup = track?.querySelector('.home-service-group:not([aria-hidden="true"])');
    if (!ticker || !originalGroup) return;
    originalGroupRef.current = originalGroup;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let groupWidth = 0;
    let isDragging = false;
    let isHovered = false;
    let isFocused = false;
    let isVisible = true;
    let pauseAutoUntil = 0;
    let startX = 0;
    let startScroll = 0;
    let rafId = 0;
    let lastTime = 0;
    let carry = 0;

    const measure = () => {
      const nextWidth = originalGroup.getBoundingClientRect().width;
      if (nextWidth > 0) {
        const hadWidth = groupWidth > 0;
        groupWidth = nextWidth;
        if (!hadWidth) ticker.scrollLeft = groupWidth;
      }
      const canScroll = groupWidth > ticker.clientWidth + 1;
      if (prevRef.current) prevRef.current.hidden = !canScroll;
      if (nextRef.current) nextRef.current.hidden = !canScroll;
    };

    const normalize = () => {
      if (groupWidth <= 0) return;
      if (ticker.scrollLeft >= groupWidth * 2) ticker.scrollLeft -= groupWidth;
      else if (ticker.scrollLeft <= 1) ticker.scrollLeft += groupWidth;
    };

    const tick = (now) => {
      rafId = 0;
      if (
        document.hidden ||
        !isVisible ||
        isDragging ||
        isHovered ||
        isFocused ||
        mq.matches ||
        groupWidth <= ticker.clientWidth + 1
      ) {
        lastTime = 0;
        return;
      }
      if (now < pauseAutoUntil) {
        lastTime = now;
        rafId = requestAnimationFrame(tick);
        return;
      }
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      carry += dt * 42;
      const step = Math.trunc(carry);
      if (step >= 1) {
        carry -= step;
        ticker.scrollLeft += step;
        normalize();
      }
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!rafId && !mq.matches && !document.hidden && isVisible) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const scrollCard = (dir) => {
      normalize();
      const card = originalGroup.querySelector('.home-service-card');
      const gap = parseFloat(getComputedStyle(originalGroup).columnGap) || 0;
      const dist = card ? card.getBoundingClientRect().width + gap : ticker.clientWidth * 0.8;
      pauseAutoUntil = performance.now() + 900;
      ticker.scrollBy({ left: dir * dist, behavior: mq.matches ? 'auto' : 'smooth' });
    };

    const onPrev = () => scrollCard(-1);
    const onNext = () => scrollCard(1);
    const onDown = (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('a, button')) return;
      isDragging = true;
      startX = e.clientX;
      startScroll = ticker.scrollLeft;
      ticker.classList.add('is-dragging');
      ticker.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!isDragging) return;
      ticker.scrollLeft = startScroll - (e.clientX - startX);
      normalize();
      startScroll = ticker.scrollLeft;
      startX = e.clientX;
    };
    const onUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      ticker.classList.remove('is-dragging');
      ticker.releasePointerCapture?.(e.pointerId);
      wake();
    };
    const onEnter = () => { isHovered = true; };
    const onLeave = () => { isHovered = false; wake(); };

    const prevBtn = prevRef.current;
    const nextBtn = nextRef.current;
    prevBtn?.addEventListener('click', onPrev);
    nextBtn?.addEventListener('click', onNext);
    ticker.addEventListener('scroll', normalize, { passive: true });
    ticker.addEventListener('pointerdown', onDown);
    ticker.addEventListener('pointermove', onMove);
    ticker.addEventListener('pointerup', onUp);
    ticker.addEventListener('pointercancel', onUp);
    ticker.addEventListener('mouseenter', onEnter);
    ticker.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', measure);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(ticker);
    ro?.observe(originalGroup);

    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible) wake();
        }, { threshold: 0.05 })
      : null;
    io?.observe(ticker);

    measure();
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      prevBtn?.removeEventListener('click', onPrev);
      nextBtn?.removeEventListener('click', onNext);
      ticker.removeEventListener('scroll', normalize);
      ticker.removeEventListener('pointerdown', onDown);
      ticker.removeEventListener('pointermove', onMove);
      ticker.removeEventListener('pointerup', onUp);
      ticker.removeEventListener('pointercancel', onUp);
      ticker.removeEventListener('mouseenter', onEnter);
      ticker.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', measure);
      ro?.disconnect();
      io?.disconnect();
    };
  }, []);

  return (
    <div
      className="home-service-carousel"
      style={{ marginTop: '28px' }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Our services"
    >
      <button
        ref={prevRef}
        className="home-service-arrow home-service-arrow--prev"
        type="button"
        aria-label="Previous services"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>

      <div className="home-service-ticker" ref={tickerRef} role="group" aria-label="Service cards" tabIndex={0}>
        <div className="home-service-track">
          <OfferingGroup ariaHidden />
          <OfferingGroup />
          <OfferingGroup ariaHidden />
        </div>
      </div>

      <button
        ref={nextRef}
        className="home-service-arrow home-service-arrow--next"
        type="button"
        aria-label="Next services"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
