import { useEffect, useRef } from 'react';

export default function ToolsShowcase() {
  const pinRef = useRef(null);
  const holeRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const pin = pinRef.current;
    const hole = holeRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!pin || !hole || !track || !bar) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cur = 0;
    let rafId = 0;
    let visible = true;

    const applyFrame = () => {
      const r = pin.getBoundingClientRect();
      const h = window.innerHeight || 1;
      const w = window.innerWidth || 1;
      const span = Math.max(1, r.height - h);
      const tgt = Math.min(Math.max(-r.top / span, 0), 1);

      cur = mq.matches ? tgt : cur + (tgt - cur) * 0.1;

      const hp = Math.min(cur / 0.2, 1);
      const R = Math.pow(hp, 2) * Math.hypot(w, h) * 0.55;
      hole.style.clipPath = `circle(${R.toFixed(1)}px at 50% 50%)`;

      const hp2 = Math.max((cur - 0.18) / 0.82, 0);
      const dist = Math.max(0, track.scrollWidth - w);
      const tx = w * (1 - Math.min(cur / 0.2, 1)) - hp2 * dist;
      track.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
      bar.style.width = `${(hp2 * 100).toFixed(2)}%`;
    };

    const frame = () => {
      rafId = 0;
      if (document.hidden || !visible) return;
      applyFrame();
      rafId = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (!rafId && !document.hidden && visible) {
        rafId = requestAnimationFrame(frame);
      }
    };

    const visEls = Array.from(pin.querySelectorAll('.vis'));
    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            visible = entry.isIntersecting;
            visEls.forEach((v) => v.classList.toggle('off', !entry.isIntersecting));
            if (visible) wake();
          });
        }, { threshold: 0.02 })
      : null;
    io?.observe(pin);

    applyFrame();
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', wake);

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('scroll', wake);
      document.removeEventListener('visibilitychange', wake);
    };
  }, []);

  return (
    <section className="tools-pin" id="tools-pin" ref={pinRef} aria-label="Tools that build careers">
      <div className="tools-stage">
        <div className="tools-intro">Keep scrolling · open the toolbox</div>
        <div className="tools-hole" id="tools-hole" ref={holeRef} aria-hidden="true" />
        <div className="tools-track" id="tools-track" ref={trackRef}>
          <div className="tools-ttl">
            <h2>Tools that build careers.</h2>
            <p>From first sketch to final render, master the exact software the industry runs on.</p>
          </div>

          <a className="sw big" id="tool-autocad" href="/courses/autocad.html" aria-label="Explore AutoCAD">
            <div><div className="no">01 / AUTODESK</div></div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                <path className="v-s v-d1" pathLength="1" d="M40 25H200V115H40Z" />
                <path className="v-s v-d2" pathLength="1" d="M120 25V70H200" />
                <path className="v-s v-d2" pathLength="1" d="M40 70H88V48A22 22 0 0 1 110 70" />
                <path className="v-a v-d3" pathLength="1" d="M40 132H200M40 127V137M200 127V137" />
                <text className="v-t v-d3o" x="120" y="146" textAnchor="middle">12.40 m</text>
                <g className="v-cross">
                  <path className="v-a" d="M-9 0H9M0 -9V9" />
                  <rect className="v-a" x="-3" y="-3" width="6" height="6" />
                </g>
              </svg>
            </div>
            <div>
              <h3>AutoCAD</h3>
              <p>Precision drafting, 3D modelling and AutoLISP. The foundation of every engineering career.</p>
              <span className="pill">Civil · Mech · Arch</span>
            </div>
          </a>

          <a className="sw" id="tool-revit" href="/courses/revit.html" aria-label="Explore Revit">
            <div className="no">02 / BIM</div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                <g transform="translate(0,106)">
                  <g className="v-lift v-l1">
                    <polygon className="v-f" points="80,0 150,28 220,0 150,-28" style={{ stroke: 'currentColor' }} />
                    <polygon className="v-f" points="80,0 150,28 150,34 80,6" />
                    <polygon className="v-f" points="150,28 220,0 220,6 150,34" />
                    <polygon className="v-s" points="150,-10 176,0 150,10 124,0" />
                  </g>
                </g>
                <g transform="translate(0,78)">
                  <g className="v-lift v-l2">
                    <polygon className="v-f" points="80,0 150,28 220,0 150,-28" style={{ stroke: 'currentColor' }} />
                    <polygon className="v-f" points="80,0 150,28 150,34 80,6" />
                    <polygon className="v-f" points="150,28 220,0 220,6 150,34" />
                    <polygon className="v-s" points="150,-10 176,0 150,10 124,0" />
                  </g>
                </g>
                <g transform="translate(0,50)">
                  <g className="v-lift v-l3">
                    <polygon className="v-f" points="80,0 150,28 220,0 150,-28" style={{ stroke: 'var(--or)' }} />
                    <polygon className="v-f" points="80,0 150,28 150,34 80,6" />
                    <polygon className="v-f" points="150,28 220,0 220,6 150,34" />
                    <polygon className="v-s" points="150,-10 176,0 150,10 124,0" />
                  </g>
                </g>
              </svg>
            </div>
            <div>
              <h3>Revit</h3>
              <p>Architecture, structure and MEP in a single intelligent model. Automate the repetitive work with Dynamo.</p>
              <span className="pill">BIM</span>
            </div>
          </a>

          <a className="sw big" id="tool-grasshopper" href="/courses/grasshopper.html" aria-label="Explore Grasshopper">
            <div className="no">03 / PARAMETRIC</div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                <rect className="v-f" x="16" y="28" width="60" height="28" rx="7" />
                <text className="v-t" x="46" y="46" textAnchor="middle">Slider</text>
                <rect className="v-f" x="16" y="94" width="60" height="28" rx="7" />
                <text className="v-t" x="46" y="112" textAnchor="middle">Series</text>
                <rect className="v-f" x="116" y="52" width="62" height="46" rx="8" />
                <text className="v-t" x="147" y="79" textAnchor="middle">Sin</text>
                <path className="v-s v-flow" d="M76 42C100 42 98 66 116 66" />
                <path className="v-s v-flow" d="M76 108C100 108 98 84 116 84" />
                <path className="v-s v-flow" d="M178 75C192 75 198 75 210 75" />
                <circle className="v-ad" cx="76" cy="42" r="3" />
                <circle className="v-ad" cx="76" cy="108" r="3" />
                <circle className="v-ad" cx="178" cy="75" r="3" />
                {[
                  [214, 67.0, 83.0, '0.00s'],
                  [222, 49.6, 100.4, '0.13s'],
                  [230, 38.6, 111.4, '0.26s'],
                  [238, 38.2, 111.8, '0.39s'],
                  [246, 48.6, 101.4, '0.52s'],
                  [254, 65.8, 84.2, '0.65s'],
                  [262, 50.6, 99.4, '0.78s'],
                  [270, 39.1, 110.9, '0.91s'],
                  [278, 37.9, 112.1, '1.04s'],
                  [286, 47.6, 102.4, '1.17s'],
                ].map(([x, y1, y2, delay]) => (
                  <line key={x} className="v-a v-bar" x1={x} x2={x} y1={y1} y2={y2} style={{ animationDelay: delay }} />
                ))}
              </svg>
            </div>
            <div>
              <h3>Grasshopper</h3>
              <p>Design with logic, not lines. Generate thousands of variations from a single definition.</p>
              <span className="pill">Computational design</span>
            </div>
          </a>

          <a className="sw" id="tool-rhino" href="/courses/rhino.html" aria-label="Explore Rhino">
            <div className="no">04 / 3D</div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                {[
                  [0, -27, '0.00s', 0.35, 'v-s'],
                  [5, -18, '0.18s', 0.45, 'v-s'],
                  [10, -9, '0.36s', 0.55, 'v-s'],
                  [15, 0, '0.54s', 0.65, 'v-a'],
                  [20, 9, '0.72s', 0.75, 'v-s'],
                  [25, 18, '0.90s', 0.85, 'v-s'],
                  [30, 27, '1.08s', 0.95, 'v-s'],
                ].map(([tx, ty, delay, opacity, cls]) => (
                  <g key={tx} transform={`translate(${tx},${ty})`}>
                    <path
                      className={`${cls} v-wave`}
                      style={{ animationDelay: delay, opacity }}
                      d="M14 70C58 20 98 120 134 70S210 20 250 70"
                    />
                  </g>
                ))}
                <g>
                  <circle className="v-ad v-pt" cx="29" cy="70" r="3.4" style={{ animationDelay: '0.0s' }} />
                  <circle className="v-ad v-pt" cx="149" cy="70" r="3.4" style={{ animationDelay: '0.4s' }} />
                  <circle className="v-ad v-pt" cx="265" cy="70" r="3.4" style={{ animationDelay: '0.8s' }} />
                </g>
              </svg>
            </div>
            <div>
              <h3>Rhinoceros</h3>
              <p>Freeform surface modelling for architecture, product design and fabrication. Built for ideas that refuse to be flat.</p>
              <span className="pill">Modelling</span>
            </div>
          </a>

          <a className="sw big" id="tool-sketchup" href="/courses/sketchup.html" aria-label="Explore Tekla & SketchUp">
            <div className="no">05 / TRIMBLE</div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                <polygon className="v-s" points="150,73 205,100 150,127 95,100" style={{ strokeDasharray: '3 4' }} />
                <polygon className="v-f v-pl" points="95,100 150,127 150,81 95,54" style={{ fillOpacity: 1 }} />
                <polygon className="v-f v-pr" points="150,127 205,100 205,54 150,81" />
                <g className="v-top">
                  <polygon className="v-f" points="150,27 205,54 150,81 95,54" style={{ stroke: 'var(--or)' }} />
                  <path className="v-a" d="M150 22V6M144 12L150 5L156 12" />
                </g>
              </svg>
            </div>
            <div>
              <h3>Tekla &amp; SketchUp</h3>
              <p>Detail steel and concrete with Tekla. Develop concepts at speed with SketchUp Pro.</p>
              <span className="pill">Explore SketchUp →</span>
            </div>
          </a>

          <a className="sw" id="tool-ilogic" href="/courses/ilogic.html" aria-label="Explore Inventor iLogic">
            <div className="no">06 / AUTOMATION</div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                <g className="v-gA">
                  <path
                    className="v-f"
                    d="M129.1,62.8 L137.8,66.0 L137.8,74.0 L129.1,77.2 L128.8,78.4 L134.7,85.5 L130.7,92.3 L121.7,90.8 L120.8,91.7 L122.3,100.7 L115.5,104.7 L108.4,98.8 L107.2,99.1 L104.0,107.8 L96.0,107.8 L92.8,99.1 L91.6,98.8 L84.5,104.7 L77.7,100.7 L79.2,91.7 L78.3,90.8 L69.3,92.3 L65.3,85.5 L71.2,78.4 L70.9,77.2 L62.2,74.0 L62.2,66.0 L70.9,62.8 L71.2,61.6 L65.3,54.5 L69.3,47.7 L78.3,49.2 L79.2,48.3 L77.7,39.3 L84.5,35.3 L91.6,41.2 L92.8,40.9 L96.0,32.2 L104.0,32.2 L107.2,40.9 L108.4,41.2 L115.5,35.3 L122.3,39.3 L120.8,48.3 L121.7,49.2 L130.7,47.7 L134.7,54.5 L128.8,61.6Z"
                  />
                  <circle className="v-s" cx="100" cy="70" r="8" />
                  <path className="v-s" d="M100 62V78M92 70H108" />
                </g>
                <g className="v-gB">
                  <path
                    className="v-f"
                    style={{ stroke: 'var(--or)' }}
                    d="M172.8,63.6 L181.7,65.9 L181.7,74.1 L172.8,76.4 L172.4,77.4 L177.0,85.3 L171.3,91.0 L163.4,86.4 L162.4,86.8 L160.1,95.7 L151.9,95.7 L149.6,86.8 L148.6,86.4 L140.7,91.0 L135.0,85.3 L139.6,77.4 L139.2,76.4 L130.3,74.1 L130.3,65.9 L139.2,63.6 L139.6,62.6 L135.0,54.7 L140.7,49.0 L148.6,53.6 L149.6,53.2 L151.9,44.3 L160.1,44.3 L162.4,53.2 L163.4,53.6 L171.3,49.0 L177.0,54.7 L172.4,62.6Z"
                  />
                  <circle className="v-a" cx="156" cy="70" r="5" />
                </g>
                <text className="v-t" x="232" y="48" textAnchor="middle">teeth = 12</text>
                <path className="v-s" d="M196 62H268" style={{ opacity: 0.5 }} />
                <g className="v-knob"><circle className="v-ad" cx="196" cy="62" r="5" /></g>
                <path className="v-s" d="M196 90H268" style={{ opacity: 0.5 }} />
                <g className="v-knob v-k2"><circle className="v-ad" cx="196" cy="90" r="5" /></g>
              </svg>
            </div>
            <div>
              <h3>Inventor iLogic</h3>
              <p>Rule-driven automation that turns one Inventor model into an entire product family.</p>
              <span className="pill">Mechanical</span>
            </div>
          </a>

          <a className="sw big" id="tool-catia" href="/courses/catia.html" aria-label="Explore CATIA">
            <div className="no">07 / DASSAULT</div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                <path className="v-a v-air" d="M10 52C80 30 190 30 290 62" />
                <path className="v-s v-air" d="M10 38C90 12 200 14 290 46" />
                <path className="v-s v-air" d="M10 112C90 118 190 112 290 96" />
                <path className="v-a v-air" d="M10 126C100 134 200 128 290 112" />
                <path className="v-f" style={{ stroke: 'var(--or)' }} d="M50 82C80 54 170 48 255 76C180 94 100 96 50 82Z" />
                <path className="v-s" d="M50 82C100 74 180 68 255 76" style={{ strokeDasharray: '2 4', opacity: 0.6 }} />
                <circle className="v-ad v-pt" cx="50" cy="82" r="3" />
                <circle className="v-ad v-pt" cx="255" cy="76" r="3" style={{ animationDelay: '.5s' }} />
              </svg>
            </div>
            <div>
              <h3>CATIA</h3>
              <p>“Not an option, it is a future.” Aerospace-grade surfacing and complex product design.</p>
              <span className="pill">Advanced</span>
            </div>
          </a>
        </div>
        <div className="tools-bar"><i id="tools-bar" ref={barRef} /></div>
      </div>
    </section>
  );
}
