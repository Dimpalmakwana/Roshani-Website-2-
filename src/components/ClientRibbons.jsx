import { useEffect, useRef } from 'react';
import { CLIENT_RIBBONS } from '../data/siteData';

export default function ClientRibbons() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    let mounted = true;
    let instance = null;

    const init = () => {
      if (!mounted || !el) return;
      if (!window.RT || typeof window.RT.createTextLoop !== 'function') {
        setTimeout(init, 60);
        return;
      }
      el.innerHTML = '';
      instance = window.RT.createTextLoop(el, {
        items: CLIENT_RIBBONS.companies,
        crossItems: CLIENT_RIBBONS.government,
        logoTone: 'light',
        crossLogoTone: 'light',
        ribbonGap: 0,
        crossMirror: true,
        crossOnTop: true,
        shape: 'wave',
        speed: 62,
        direction: 'forward',
        separator: '✦',
        curviness: 40,
        tilt: 0,
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: 1.5,
        uppercase: false,
        color: '#FFFDF7',
        ribbon: true,
        ribbonColor: '#244C3A',
        ribbonWidth: 60,
        itemHeight: 32,
        itemPad: 28,
        logoMaxWidth: 118,
        edgeFade: 0,
        cross: true,
        crossColor: '#C96B50',
        crossTextColor: '#18382B',
        crossAngle: 10,
        draggable: true,
        scrollBoost: 0.4,
        outline: false,
        pauseOnHover: true,
      });
    };

    init();

    return () => {
      mounted = false;
      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
      }
      el.innerHTML = '';
    };
  }, []);

  return (
    <section id="clients-showcase" style={{ padding: '44px 0 28px' }}>
      <div className="w" style={{ textAlign: 'center', marginBottom: '14px' }}>
        <h2 className="rv in" style={{ fontSize: 'clamp(1.85rem,4.2vw,3.2rem)', marginBottom: '12px' }}>
          Trusted by Organisations Across Industries
        </h2>
        <p style={{ color: 'var(--mu)', maxWidth: '64ch', margin: '0 auto' }}>
          Building lasting relationships with government organisations, public-sector institutions and leading companies
          across engineering, infrastructure, manufacturing and technology.
        </p>
      </div>
      <div className="tl-wrap" id="tl" ref={wrapRef} style={{ borderBlock: 0, background: 'transparent' }} />
    </section>
  );
}
