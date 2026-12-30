import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function ToolboxPopup() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname !== '/') return;
    let shown = false;
    const timer = window.setTimeout(() => {
      if (shown || document.hidden) return;
      shown = true;
      setHidden(false);
      requestAnimationFrame(() => setOpen(true));
    }, 30000);

    return () => clearTimeout(timer);
  }, [pathname]);

  const close = () => {
    setOpen(false);
    setTimeout(() => setHidden(true), 320);
  };

  const explore = () => {
    close();
    const pin = document.getElementById('tools-pin');
    if (!pin) return;
    const r = pin.getBoundingClientRect();
    const pinTop = window.scrollY + r.top;
    const span = Math.max(1, pin.offsetHeight - (window.innerHeight || 1));
    window.scrollTo({ top: Math.round(pinTop + span * 0.21), behavior: 'smooth' });
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (hidden) return null;

  return (
    <div
      className={`tb-popup${open ? ' open' : ''}`}
      id="toolboxPopup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tbPopupTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="tb-popup-card">
        <button type="button" className="tb-popup-close" id="tbPopupClose" aria-label="Close toolbox popup" onClick={close}>
          ×
        </button>
        <div className="tb-popup-visual" aria-hidden="true">
          <span className="tb-popup-live"><i className="tb-pulse-dot" /> Interactive Toolbox</span>
          <div className="tb-mini-stack">
            <div className="tb-mini-card tb-mini-card--light">
              <small>01 / AUTODESK</small>
              <svg viewBox="0 0 120 56" fill="none">
                <rect x="14" y="10" width="92" height="36" stroke="#244C3A" strokeWidth="1.6" />
                <path d="M60 10V28H106" stroke="#244C3A" strokeWidth="1.4" />
                <circle cx="82" cy="22" r="8" stroke="#C96B50" strokeWidth="1.4" />
                <circle cx="82" cy="22" r="2.5" fill="#C96B50" />
              </svg>
              <strong>AutoCAD</strong>
            </div>
            <div className="tb-mini-card tb-mini-card--dark">
              <small>02 / BIM</small>
              <svg viewBox="0 0 120 56" fill="none">
                <polygon points="60,8 96,20 60,32 24,20" stroke="#C96B50" strokeWidth="1.5" fill="rgba(255,253,247,0.08)" />
                <polygon points="60,18 96,30 60,42 24,30" stroke="#FFFDF7" strokeWidth="1.3" fill="rgba(255,253,247,0.05)" />
                <polygon points="60,28 96,40 60,52 24,40" stroke="#FFFDF7" strokeWidth="1.2" opacity="0.65" />
              </svg>
              <strong>Revit BIM</strong>
            </div>
          </div>
          <div className="tb-popup-visual-foot">58+ Engineering &amp; Design Tools</div>
        </div>

        <div className="tb-popup-body">
          <span className="tb-popup-badge">Step Inside the Studio</span>
          <h3 id="tbPopupTitle">Tools that build careers.</h3>
          <p>
            From first sketch to final render — master the exact CAD, BIM &amp; simulation software hiring teams run on.
          </p>
          <div className="tb-popup-pills" aria-hidden="true">
            <span>AutoCAD</span>
            <span>Revit</span>
            <span>CATIA</span>
            <span>SOLIDWORKS</span>
            <span>ANSYS</span>
            <span>+53 More</span>
          </div>
          <div className="tb-popup-actions">
            <button type="button" className="btn p tb-popup-explore" id="tbPopupExplore" onClick={explore}>
              <span>Explore Toolbox</span>
              <span className="tb-popup-arrow" aria-hidden="true">→</span>
            </button>
            <button type="button" className="tb-popup-later" id="tbPopupLater" onClick={close}>
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
