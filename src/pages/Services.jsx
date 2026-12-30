import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CATEGORIES,
  CONSULTANCY_EXPERTISE,
  CONSULTANCY_PROJECTS,
  COURSE_CATEGORY_CARDS,
  COURSES,
  SOFTWARE_CATEGORIES,
  SOFTWARE_SOLUTIONS_CARDS,
} from '../data/siteData';

const SOFTWARE_FILTER_LIST = ['All Software', 'CAD', 'BIM', 'Structural', 'Mechanical', 'Simulation', 'Visualization'];

function SoftwareSolutionsPanel() {
  const [filter, setFilter] = useState('All Software');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(6);
  const catalogueRef = useRef(null);
  const searchRef = useRef(null);

  const products = useMemo(() => {
    const map = new Map(COURSES.map((c) => [c.slug, c]));
    return Object.entries(SOFTWARE_CATEGORIES).flatMap(([category, slugs]) =>
      slugs.filter((s) => map.has(s)).map((s) => ({ category, course: map.get(s) }))
    );
  }, []);

  const matches = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter(
      ({ category, course }) =>
        (filter === 'All Software' || category === filter) &&
        `${course.name} ${category}`.toLowerCase().includes(q)
    );
  }, [products, filter, search]);

  const applyFilterAndScroll = (cat) => {
    setFilter(cat);
    setSearch('');
    setLimit(6);
    searchRef.current?.focus({ preventScroll: true });
    catalogueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="ss-wrap">
      <div className="ss-hero">
        <div>
          <h3>Software Solutions</h3>
          <strong>Empowering Design. Engineering Innovation.</strong>
          <p>
            Explore professional CAD, BIM and product design software solutions that support engineering, architecture,
            manufacturing and infrastructure development.
          </p>
          <div className="ss-actions">
            <button type="button" className="btn p" onClick={() => applyFilterAndScroll('All Software')}>
              Explore Software
            </button>
            <Link className="btn p" to="/contact?enquiry=service&service=software-solutions">
              Request a Quote
            </Link>
          </div>
        </div>
        <img src="/assets/images/hero-bim.webp" alt="Architectural building model with exposed wireframe detail" />
      </div>

      <section>
        <h4>Powerful Tools for Professional Excellence</h4>
        <p>
          Discover specialized software solutions designed to simplify complex engineering workflows, improve design
          accuracy and enhance productivity.
        </p>
        <div className="ss-grid">
          {SOFTWARE_SOLUTIONS_CARDS.map((card) => (
            <article key={card.title}>
              <div className="ss-picture">
                <img loading="lazy" src={card.image} alt="" />
              </div>
              <div className="ss-body">
                <svg aria-hidden="true">
                  <use href={`/assets/consultancy-icons.svg#${card.icon}`} />
                </svg>
                <h5>{card.title}</h5>
                <ul>
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  href="#ss-catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    applyFilterAndScroll(card.filter);
                  }}
                >
                  Explore Solutions →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="ss-catalogue" ref={catalogueRef}>
        <h4>Software Product Catalogue</h4>
        <input
          ref={searchRef}
          type="search"
          aria-label="Search software by name or category"
          placeholder="Search software products…"
          id="ss-search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setLimit(6);
          }}
        />
        <div className="ss-filters">
          {SOFTWARE_FILTER_LIST.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setLimit(6);
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <p role="status" id="ss-count">
          {matches.length
            ? `Showing ${Math.min(limit, matches.length)} of ${matches.length} products`
            : 'No matching software. Try another name or category.'}
        </p>
        <div id="ss-products" className="ss-grid">
          {matches.slice(0, limit).map(({ category, course }) => (
            <article key={`${category}-${course.slug}`} className="ss-product">
              <div className="ss-body">
                <img loading="lazy" src={course.image} alt="" />
                <small>{category}</small>
                <h5>{course.name}</h5>
                <p>{course.description}</p>
                <ul>
                  {course.topics.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <details>
                  <summary>View Details</summary>
                  <ul>
                    {course.modules.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
                <Link className="btn" to="/contact?enquiry=service&service=software-solutions">
                  Request a Quote
                </Link>
              </div>
            </article>
          ))}
        </div>
        {limit < matches.length && (
          <button type="button" id="ss-more" className="btn" onClick={() => setLimit((prev) => prev + 6)}>
            Show more products
          </button>
        )}
      </section>

      <section>
        <h4>Software Licensing &amp; Support</h4>
        <div className="ss-tiles">
          {[
            ['badge-check', 'Software Licensing', 'Assistance in identifying suitable software licensing options.'],
            ['monitor-cog', 'Installation & Configuration', 'Technical guidance for software installation and setup.'],
            ['headset', 'Technical Support', 'Assistance with software-related queries and technical challenges.'],
            [
              'graduation-cap',
              'Training & Implementation',
              'Support for learning software tools and integrating them into professional workflows.',
            ],
          ].map(([icon, title, desc]) => (
            <article key={title}>
              <svg aria-hidden="true"><use href={`/assets/consultancy-icons.svg#${icon}`} /></svg>
              <strong>{title}</strong>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h4>Our Software Solution Process</h4>
        <ol className="ss-steps">
          {[
            ['clipboard-list', '01', 'Understand Requirements'],
            ['lightbulb', '02', 'Recommend Software'],
            ['badge-check', '03', 'Licensing Assistance'],
            ['graduation-cap', '04', 'Implementation & Training'],
            ['headset', '05', 'Ongoing Support'],
          ].map(([icon, num, label]) => (
            <li key={num}>
              <svg aria-hidden="true"><use href={`/assets/consultancy-icons.svg#${icon}`} /></svg>
              <small>{num}</small>
              {label}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h4>Industries We Serve</h4>
        <div className="ss-tiles">
          {[
            ['pencil-ruler', 'Architecture'],
            ['building-2', 'Construction'],
            ['boxes', 'Structural Engineering'],
            ['cog', 'Manufacturing'],
            ['scan-line', 'Infrastructure'],
            ['monitor', 'Industrial Engineering'],
            ['lightbulb', 'Product Development'],
            ['graduation-cap', 'Education & Training'],
          ].map(([icon, label]) => (
            <article key={label}>
              <svg aria-hidden="true"><use href={`/assets/consultancy-icons.svg#${icon}`} /></svg>
              <strong>{label}</strong>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h4>Why Choose Roshani?</h4>
        <div className="ss-tiles">
          {[
            ['monitor', 'Professional Software Solutions'],
            ['cog', 'Technical Expertise'],
            ['badge-check', 'Licensing Guidance'],
            ['building-2', 'Industry-Oriented Solutions'],
            ['graduation-cap', 'Training & Implementation'],
            ['headset', 'Dedicated Technical Support'],
          ].map(([icon, label]) => (
            <article key={label}>
              <svg aria-hidden="true"><use href={`/assets/consultancy-icons.svg#${icon}`} /></svg>
              <strong>{label}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="ss-banner">
        <h4>Find the Right Software for Your Business</h4>
        <p>
          Whether you are designing buildings, developing products or managing complex engineering projects, connect
          with our team to explore suitable software solutions.
        </p>
        <div className="ss-actions">
          <Link className="btn p" to="/contact?enquiry=service&service=software-solutions">
            Request a Quote
          </Link>
          <Link className="btn p" to="/contact?enquiry=service&service=software-solutions">
            Talk to an Expert
          </Link>
        </div>
      </section>
    </div>
  );
}

function ConsultancyPanel() {
  const dialogRef = useRef(null);

  return (
    <div id="svc-panel-consultancy-inner">
      <div className="ec-hero">
        <div>
          <h3>Engineering Consultancy</h3>
          <p>
            Technical consultancy covering architectural planning, interior detailing, structural modelling, BIM
            coordination and product design support.
          </p>
          <Link className="btn p" to="/contact?enquiry=service&service=architecture-interior-structural-consultancy">
            Enquire Now
          </Link>
        </div>
        <img
          src="/assets/images/hero-arch-cad.webp"
          loading="lazy"
          alt="Modern home transitioning from a rendered facade to a wireframe drawing"
        />
      </div>

      <section>
        <h4>Our Engineering Expertise</h4>
        <p className="ec-subtitle">Transforming ideas into practical, precise and efficient engineering solutions.</p>
        <p className="ec-summary">
          Roshani provides multidisciplinary engineering consultancy, combining technical knowledge with modern design
          tools to support architectural, structural, interior and product development requirements.
        </p>
        <div className="ec-services">
          {CONSULTANCY_EXPERTISE.map((card) => (
            <article key={card.title} className="ec-card ec-visible">
              <div className="ec-image">
                <img loading="lazy" src={card.image} alt={card.alt} />
              </div>
              <h5>
                <svg aria-hidden="true"><use href={`/assets/consultancy-icons.svg#${card.icon}`} /></svg>
                {card.title}
              </h5>
              <ul>
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h4>Our Consultancy Process</h4>
        <ol className="ec-steps ec-visible">
          {[
            ['clipboard-list', '01', 'Requirement Analysis'],
            ['lightbulb', '02', 'Concept & Planning'],
            ['monitor-cog', '03', 'Design & Development'],
            ['list-checks', '04', 'Review & Validation'],
            ['package-check', '05', 'Final Delivery'],
          ].map(([icon, num, label]) => (
            <li key={num}>
              <svg aria-hidden="true"><use href={`/assets/consultancy-icons.svg#${icon}`} /></svg>
              <span>{num}</span>
              {label}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h4>Why Choose Roshani?</h4>
        <ul className="ec-features ec-visible">
          {[
            ['graduation-cap', 'Technical Expertise'],
            ['monitor', 'Advanced Design Tools'],
            ['sliders-horizontal', 'Customized Solutions'],
            ['badge-check', 'Quality & Precision'],
            ['scan-line', 'Design Optimization'],
            ['headset', 'Dedicated Technical Support'],
          ].map(([icon, label]) => (
            <li key={label}>
              <svg aria-hidden="true"><use href={`/assets/consultancy-icons.svg#${icon}`} /></svg>
              {label}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h4>Our Projects</h4>
        <p className="ec-summary">
          Illustrative concepts only. These examples do not represent completed Roshani projects.
        </p>
        <div className="ec-projects ec-visible">
          {CONSULTANCY_PROJECTS.map((project) => (
            <article key={project.title} className="ec-card">
              <div className="ec-image">
                <img loading="lazy" src={project.image} alt={project.alt} />
              </div>
              <small>{project.category}</small>
              <h5>{project.title}</h5>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
        <button
          type="button"
          className="ec-all"
          aria-haspopup="dialog"
          onClick={() => dialogRef.current?.showModal()}
        >
          View All Projects <span aria-hidden="true">↗</span>
        </button>
        <dialog ref={dialogRef} aria-labelledby="ec-gallery-title">
          <form method="dialog">
            <button aria-label="Close gallery" autoFocus>×</button>
          </form>
          <h4 id="ec-gallery-title">Illustrative project concepts</h4>
          <div className="ec-gallery">
            {CONSULTANCY_PROJECTS.map((project) => (
              <article key={project.title} className="ec-card">
                <div className="ec-image">
                  <img loading="lazy" src={project.image} alt={project.alt} />
                </div>
                <small>{project.category}</small>
                <h5>{project.title}</h5>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </dialog>
      </section>

      <div className="ec-banner ec-visible">
        <img
          loading="lazy"
          src="/assets/images/consultancy/crane.webp"
          alt="Construction team overlooking an industrial building site"
        />
        <h4>Let&apos;s Build Something Together</h4>
        <p>
          Have an engineering challenge or a project in mind? Connect with our team to explore tailored engineering
          solutions that meet your technical and business requirements.
        </p>
        <Link className="btn p" to="/contact?enquiry=service&service=architecture-interior-structural-consultancy">
          Request a Consultation
        </Link>
      </div>
    </div>
  );
}

export default function Services() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'training';
  const [tab, setTab] = useState(
    ['software', 'training', 'consultancy'].includes(initialTab) ? initialTab : 'training'
  );
  const [activeCategory, setActiveCategory] = useState(CATEGORIES.PDM);
  const [query, setQuery] = useState('');
  const [sortMode, setSortMode] = useState('d');
  const [pageIdx, setPageIdx] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const gridRef = useRef(null);

  useEffect(() => {
    document.title = 'Services & Training Courses – Roshani Technologies';
  }, []);

  useEffect(() => {
    const updatePerPage = () => {
      if (window.innerWidth <= 640) setPerPage(1);
      else if (window.innerWidth <= 960) setPerPage(2);
      else setPerPage(3);
    };
    updatePerPage();
    window.addEventListener('resize', updatePerPage);
    return () => window.removeEventListener('resize', updatePerPage);
  }, []);

  const categoryCourses = useMemo(
    () => COURSES.filter((c) => c.category === activeCategory),
    [activeCategory]
  );

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = categoryCourses.filter((c) =>
      `${c.name} ${c.description} ${c.topics.join(' ')} ${c.modules.join(' ')}`.toLowerCase().includes(q)
    );
    if (sortMode === 'a') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortMode === 'z') return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [categoryCourses, query, sortMode]);

  useEffect(() => {
    setPageIdx(0);
  }, [activeCategory, query, sortMode]);

  const maxStart = Math.max(0, filteredCourses.length - perPage);
  const safeStart = Math.min(pageIdx, maxStart);
  const visibleCourses = filteredCourses.slice(safeStart, safeStart + perPage);

  return (
    <section id="page-services" className="page-view">
      <div className="w">
        <div className="eyebrow">Services &amp; Training</div>
        <h2>Engineering services and training programmes.</h2>

        <div className="svc-tabs" id="svc-tabs" role="tablist" aria-label="Services">
          <button
            className={`svc-tab${tab === 'software' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            id="svc-tab-software"
            aria-controls="svc-panel-software"
            aria-selected={tab === 'software'}
            onClick={() => setTab('software')}
          >
            <small aria-hidden="true">01</small>
            <h3>Software Solutions</h3>
            <span>Licensed CAD, BIM and product design software</span>
          </button>
          <button
            className={`svc-tab${tab === 'training' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            id="svc-tab-training"
            aria-controls="courses"
            aria-selected={tab === 'training'}
            onClick={() => setTab('training')}
          >
            <small aria-hidden="true">02</small>
            <h3>Training / Courses</h3>
            <span>Professional CAD, BIM and product design training</span>
          </button>
          <button
            className={`svc-tab${tab === 'consultancy' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            id="svc-tab-consultancy"
            aria-controls="svc-panel-consultancy"
            aria-selected={tab === 'consultancy'}
            onClick={() => setTab('consultancy')}
          >
            <small aria-hidden="true">03</small>
            <h3>Engineering Consultancy</h3>
            <span>Architecture, interior, structural and product design</span>
          </button>
        </div>

        <div className="svc-part svc-panel" id="svc-panel-software" role="tabpanel" hidden={tab !== 'software'}>
          <SoftwareSolutionsPanel />
        </div>

        <div className="svc-part svc-panel" id="svc-panel-consultancy" role="tabpanel" hidden={tab !== 'consultancy'}>
          <ConsultancyPanel />
        </div>

        <div className="svc-part svc-panel" id="courses" role="tabpanel" hidden={tab !== 'training'}>
          <div className="eyebrow" style={{ marginTop: '56px' }}>Explore Our Professional Training Courses</div>
          <h3 style={{ fontSize: 'clamp(1.6rem,3.6vw,2.6rem)', marginBottom: '10px' }}>
            Discover our training programmes, Select a course to explore.
          </h3>
          <p style={{ color: 'var(--mu)', maxWidth: '58ch', margin: '0 0 18px' }}>
            Select a category or search by software and topic. Click any course card to view its curriculum outline.
          </p>

          <div className="course-category-grid" id="chips">
            {COURSE_CATEGORY_CARDS.map((card, index) => {
              const on = activeCategory === card.category;
              return (
                <button
                  key={card.category}
                  className={`course-category-card${on ? ' a' : ''}`}
                  aria-pressed={on}
                  type="button"
                  onClick={() => setActiveCategory(card.category)}
                >
                  <small>{String(index + 1).padStart(2, '0')}</small>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </button>
              );
            })}
          </div>

          <div className="tools">
            <input
              id="q"
              type="search"
              placeholder="Search courses or topics…"
              aria-label="Search courses"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select id="so" aria-label="Sort courses" value={sortMode} onChange={(e) => setSortMode(e.target.value)}>
              <option value="d">Sort: Featured</option>
              <option value="a">Name A–Z</option>
              <option value="z">Name Z–A</option>
            </select>
            <div id="cnt" aria-live="polite">
              {filteredCourses.length} of {categoryCourses.length} courses
            </div>
          </div>

          <div className="course-carousel" id="course-carousel" role="region" aria-roledescription="carousel">
            {filteredCourses.length > perPage && (
              <div id="course-controls">
                <button
                  type="button"
                  aria-label="Previous courses"
                  onClick={() => setPageIdx((p) => (p <= 0 ? maxStart : p - 1))}
                >
                  ←
                </button>
                <span id="course-position">
                  {safeStart + 1} / {maxStart + 1}
                </span>
                <button
                  type="button"
                  aria-label="Next courses"
                  onClick={() => setPageIdx((p) => (p >= maxStart ? 0 : p + 1))}
                >
                  →
                </button>
              </div>
            )}

            <div className="grid" id="grid" ref={gridRef} style={{ gridTemplateColumns: `repeat(${perPage}, minmax(0, 1fr))` }}>
              {visibleCourses.length ? (
                visibleCourses.map((c) => (
                  <article
                    key={c.slug}
                    className={`cc rv in cc-${c.slug}${c.category === CATEGORIES.SPECIAL ? ' professional-course' : ''}`}
                    style={{ visibility: 'visible', gridColumn: 'auto' }}
                  >
                    <Link
                      className="cc-course-link"
                      to={`/courses/${encodeURIComponent(c.slug)}`}
                      aria-label={`View ${c.name} course details`}
                    />
                    <div className="th">
                      <img src={c.image} alt={c.name} loading="lazy" />
                    </div>
                    <div className="cb">
                      <small>{c.category}</small>
                      <h3>{c.name}</h3>
                      <p>{c.description}</p>
                      {c.topics.length > 0 && (
                        <div className="tp">
                          {c.topics.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      )}
                      <div className="ac">
                        <Link
                          className="btn"
                          to={`/contact?enquiry=course&course=${encodeURIComponent(c.slug)}`}
                        >
                          Enquire Now
                        </Link>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <p>No matching courses.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
