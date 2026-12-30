import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'FAQ', to: '/faq' },
];

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const linksRef = useRef(null);
  const thumbRef = useRef(null);
  const loginRef = useRef(null);

  const isRouteActive = (to) => {
    if (to === '/') return pathname === '/';
    if (to === '/services') return pathname.startsWith('/services') || pathname.startsWith('/courses');
    if (to === '/blogs') return pathname.startsWith('/blogs');
    return pathname.startsWith(to);
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Position the sliding pill thumb on desktop
  useEffect(() => {
    const container = linksRef.current;
    const thumb = thumbRef.current;
    if (!container || !thumb) return;

    const positionThumb = (target) => {
      if (window.innerWidth <= 960 || !target) {
        thumb.style.opacity = '0';
        return;
      }
      const cRect = container.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      thumb.style.opacity = '1';
      thumb.style.width = `${tRect.width}px`;
      thumb.style.height = `${tRect.height}px`;
      thumb.style.transform = `translate3d(${tRect.left - cRect.left}px, ${tRect.top - cRect.top}px, 0)`;
    };

    const getActive = () => container.querySelector('a.act') || container.querySelector('a');
    thumb.style.transition = 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), width 0.38s cubic-bezier(0.22, 1, 0.36, 1), height 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';

    const initId = requestAnimationFrame(() => positionThumb(getActive()));
    const onResize = () => positionThumb(getActive());
    const onEnter = (e) => {
      const a = e.target.closest('a');
      if (a && container.contains(a)) positionThumb(a);
    };
    const onLeave = () => positionThumb(getActive());

    window.addEventListener('resize', onResize);
    container.addEventListener('pointerover', onEnter);
    container.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(initId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerover', onEnter);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [pathname]);

  // Enhance Log In button with original specular glass effect
  useEffect(() => {
    const el = loginRef.current;
    if (!el) return;
    const apply = () => {
      if (window.RT && typeof window.RT.enhanceSpecularButton === 'function') {
        window.RT.enhanceSpecularButton(el, {
          size: 'lg',
          radius: 18,
          tint: '#FFFDF7',
          tintOpacity: 0.08,
          textColor: '#FFFDF7',
          lineColor: '#F6F0E4',
          baseColor: '#244C3A',
          intensity: 1,
          idleIntensity: 0.35,
          shineSize: 10,
          shineFade: 34,
          thickness: 1.2,
          glow: 0.7,
          followMouse: true,
          proximity: 250,
        });
      }
    };
    apply();
    const timer = setTimeout(apply, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header id="hd" className={scrolled ? 's' : ''}>
      <div className="w">
        <nav aria-label="Main navigation">
          <Link className="logo" to="/" data-route="/">
            <img
              src="/assets/images/ONLY LOGO ROSHANI TECHNOLOGIES PVT LTD.png"
              alt="Roshani Technologies Pvt. Ltd."
            />
            Roshani Technologies Pvt. Ltd.
          </Link>

          <div
            className={`links${menuOpen ? ' o' : ''}`}
            id="lk"
            ref={linksRef}
            data-theme="dark"
            data-frame="true"
            data-size="md"
          >
            <span className="rubber-nav-thumb" ref={thumbRef} aria-hidden="true" />
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-route={item.to}
                className={isRouteActive(item.to) ? 'act' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mob-auth">
              <Link className="btn p" to="/contact" onClick={() => setMenuOpen(false)}>
                Contact Us
              </Link>
              <Link className="btn nav-auth" to="/login" onClick={() => setMenuOpen(false)}>
                Log In
              </Link>
            </div>
          </div>

          <div className="nav-actions" id="navActions">
            <Link className="btn p" to="/contact" data-route="/contact">
              Contact Us
            </Link>
            <Link className="btn nav-auth" to="/login" data-route="/login" id="navLogin" ref={loginRef}>
              Log In
            </Link>
          </div>

          <button
            id="mb"
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </nav>
      </div>
    </header>
  );
}
