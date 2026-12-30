import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ClientRibbons from '../components/ClientRibbons';
import LeadershipCarousel from '../components/LeadershipCarousel';
import HomeServiceCarousel from '../components/HomeServiceCarousel';
import ToolsShowcase from '../components/ToolsShowcase';
import ToolboxPopup from '../components/ToolboxPopup';
import { ABOUT_STATS, SOFTWARE_STRIP_LINKS, TESTIMONIALS } from '../data/siteData';

const ABOUT_TEXT =
  'Roshani Technologies Pvt. Ltd. is an All India distributor of engineering software solutions. We provide professional training, software solutions and engineering consultancy for CAD, BIM, CAM, CAE and related technologies.';

export default function Home() {
  const statsCardRef = useRef(null);
  const bigRef = useRef(null);
  const mhRef = useRef(null);

  useEffect(() => {
    document.title = 'Roshani Technologies – CAD, BIM & Product Design Training, Vadodara';
  }, []);

  // MaskedHeading cursor-gradient spotlight
  useEffect(() => {
    const mh = mhRef.current;
    if (!mh) return;
    mh.classList.add('mh-gradient');
    const onMove = (e) => {
      const r = mh.getBoundingClientRect();
      const x = ((e.clientX - r.left) / (r.width || 1)) * 100;
      const y = ((e.clientY - r.top) / (r.height || 1)) * 100;
      mh.style.setProperty('--mx', `${x.toFixed(1)}%`);
      mh.style.setProperty('--my', `${y.toFixed(1)}%`);
    };
    mh.addEventListener('pointermove', onMove);
    return () => mh.removeEventListener('pointermove', onMove);
  }, []);

  // Word-by-word scroll reveal on #big and h2.rv gradient mask
  useEffect(() => {
    const big = bigRef.current;
    const words = big ? Array.from(big.querySelectorAll('span')) : [];
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (big && words.length && !mq.matches) {
        const r = big.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          const p = Math.min(1, Math.max(0, (window.innerHeight * 0.88 - r.top) / (window.innerHeight * 0.5)));
          words.forEach((w, i) => {
            const q = Math.min(1, Math.max(0, (p - (i / words.length) * 0.8) / 0.2));
            w.style.opacity = String(0.14 + 0.86 * q);
            w.style.transform = `translateY(${(1 - q) * 8}px)`;
          });
        }
      }

      document.querySelectorAll('#main h2.rv').forEach((heading) => {
        if (mq.matches) {
          heading.style.setProperty('--m', '100%');
          return;
        }
        const r = heading.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          const pct = ((window.innerHeight * 0.98 - r.top) / (window.innerHeight * 0.25)) * 100;
          heading.style.setProperty('--m', `${Math.min(100, Math.max(45, pct))}%`);
        } else if (r.top <= 0) {
          heading.style.setProperty('--m', '100%');
        }
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Reveal .rv elements and animate stat counters on scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll('#main .rv').forEach((el) => io.observe(el));

    const card = statsCardRef.current;
    if (!card) return () => io.disconnect();
    const nums = Array.from(card.querySelectorAll('b[data-count]'));
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let statRaf = 0;

    const formatVal = (el, val) => {
      const suffix = el.dataset.suffix || '';
      const str = el.dataset.comma === '1' ? Math.round(val).toLocaleString('en-US') : String(Math.round(val));
      el.textContent = str + suffix;
    };

    const runCount = () => {
      if (mq.matches) {
        nums.forEach((el) => formatVal(el, Number(el.dataset.count || 0)));
        return;
      }
      const start = performance.now();
      const duration = 1400;
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        nums.forEach((el) => formatVal(el, Number(el.dataset.count || 0) * eased));
        if (p < 1) statRaf = requestAnimationFrame(step);
      };
      statRaf = requestAnimationFrame(step);
    };

    const statIo = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          statIo.disconnect();
          runCount();
        }
      },
      { threshold: 0.25 }
    );
    statIo.observe(card);

    return () => {
      io.disconnect();
      statIo.disconnect();
      cancelAnimationFrame(statRaf);
    };
  }, []);

  return (
    <>
      <main id="main">
        {/* 1. Hero Section */}
        <section id="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="w hb">
            <div className="hb-copy">
              <div className="eyebrow">Roshani Technologies Pvt. Ltd. · Vadodara</div>
              <h1>
                <span><i style={{ '--i': 0 }}>Shaping Tomorrow</i></span>
                <span><i style={{ '--i': 1 }}>Through Precision</i></span>
                <span><i style={{ '--i': 2 }}>Design &amp; Engineering.</i></span>
              </h1>
              <p>
                Practical engineering technology solutions, technical consultancy and hands-on CAD, BIM and product
                design training.
              </p>
              <div className="cta">
                <Link className="btn p" to="/services" data-route="/services">
                  Explore Services &amp; Courses →
                </Link>
                <Link className="btn" to="/contact" data-route="/contact">
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Trusted by Organisations Across Industries (Dual Wavy Ribbons) */}
        <ClientRibbons />

        {/* 3. Masked Kinetic Heading */}
        <section style={{ padding: '20px 0 0' }}>
          <div className="w">
            <h2 className="mh" id="mh" ref={mhRef}>
              Draw. Model. Build.
            </h2>
          </div>
        </section>

        {/* 4. Who we are + Stats + Leadership Carousel */}
        <section id="about" style={{ paddingTop: '24px' }}>
          <div className="w about-grid">
            <div className="about-copy">
              <div className="eyebrow">Who we are</div>
              <p className="big" id="big" ref={bigRef}>
                {ABOUT_TEXT.split(/\s+/).map((word, idx) => (
                  <span key={idx} style={{ display: 'inline-block', marginRight: '0.26em' }}>
                    {word}
                  </span>
                ))}
              </p>

              <div className="about-stats-card rv" ref={statsCardRef} aria-label="Roshani Technologies milestones">
                {ABOUT_STATS.map((stat) => (
                  <div key={stat.label.join(' ')} className="about-stat">
                    <b
                      data-count={stat.count}
                      data-suffix={stat.suffix}
                      data-comma={stat.comma ? '1' : undefined}
                    >
                      {`0${stat.suffix}`}
                    </b>
                    <span>
                      {stat.label.map((line, i) => (
                        <span key={line}>
                          {line}
                          {i < stat.label.length - 1 && <br />}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <LeadershipCarousel />
          </div>
        </section>

        {/* 5. What we offer + Software Strip */}
        <section id="home-overview" style={{ background: 'var(--bg2)' }}>
          <div className="w">
            <div className="eyebrow">What we offer</div>
            <h2 className="rv">Engineering services, training &amp; technologies.</h2>
            <HomeServiceCarousel />

            <section className="software-strip" aria-labelledby="software-strip-title">
              <div className="eyebrow">Tools &amp; platforms</div>
              <h3 id="software-strip-title">Industry-Relevant Software &amp; Technologies</h3>
              <div className="software-name-list" aria-label="Software and technologies">
                {SOFTWARE_STRIP_LINKS.map((sw) => (
                  <Link key={sw.to} to={sw.to} data-route={sw.to}>
                    {sw.label}
                  </Link>
                ))}
              </div>
              <p>
                Product names are used for identification. Software and technology names are trademarks of their
                respective owners.
              </p>
            </section>
          </div>
        </section>

        {/* 6. Student Experiences */}
        <section className="voices" id="testimonials" aria-labelledby="testimonials-title">
          <div className="w">
            <p className="voices-eyebrow">STUDENT EXPERIENCES</p>
            <h2 id="testimonials-title">What our students say</h2>
            <p className="voices-intro">Hear from learners who have built their skills with Roshani.</p>
            <div className="q-grid" aria-label="Student testimonials">
              {TESTIMONIALS.map((t, idx) => (
                <details key={t.name} className="q-card" name="student-testimonials" open={idx === 0}>
                  <summary>
                    <span className="q-card-title">
                      <span className="q-card-prompt">{t.prompt}</span>
                      <span className="q-card-name">{t.name}</span>
                    </span>
                  </summary>
                  <div className="q-card-copy">
                    <blockquote>{t.quote}</blockquote>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Tools that build careers (Scroll-pinned showcase) */}
        <ToolsShowcase />
      </main>

      <ToolboxPopup />
    </>
  );
}
