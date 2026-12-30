import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { COURSES } from '../data/siteData';

const INTERACTIVE_LAB_MAP = {
  autocad: '/courses/autocad.html',
  revit: '/courses/revit.html',
  catia: '/courses/catia.html',
  grasshopper: '/courses/grasshopper.html',
  rhinoceros: '/courses/rhino.html',
  'sketchup-pro': '/courses/sketchup.html',
  'ilogic-programming': '/courses/ilogic.html',
};

export default function CourseDetail() {
  const { slug } = useParams();
  const decodedSlug = decodeURIComponent(slug || '');
  const course = COURSES.find((c) => c.slug === decodedSlug);

  useEffect(() => {
    document.title = course
      ? `${course.name} Course – Roshani Technologies`
      : 'Course Not Found – Roshani Technologies';
  }, [course]);

  if (!course) {
    return (
      <section id="det" className="is-react-page" aria-label="Course Details">
        <div className="w" id="dc">
          <Link to="/services" className="btn">← Back to Services &amp; Courses</Link>
          <h2 className="rv in" style={{ marginTop: '32px' }}>Course not found</h2>
          <p style={{ color: 'var(--mu)', marginTop: '12px' }}>
            We could not find a course matching <code>{decodedSlug}</code>.
          </p>
        </div>
      </section>
    );
  }

  const related = COURSES.filter((x) => x.category === course.category && x.slug !== course.slug).slice(0, 3);
  const labUrl = INTERACTIVE_LAB_MAP[course.slug];

  return (
    <section id="det" className="is-react-page" aria-label="Course Details">
      <div className="w" id="dc">
        <Link to="/services?tab=training" className="btn">← Back to Services &amp; Courses</Link>
        <div className="eyebrow" style={{ marginTop: '36px' }}>{course.category}</div>
        <h2 className="rv in">{course.name}</h2>
        <p style={{ color: 'var(--mu)', maxWidth: '60ch', fontSize: '1.15rem' }}>{course.description}</p>

        <div
          style={{
            marginTop: '24px',
            maxWidth: '680px',
            borderRadius: '18px',
            overflow: 'hidden',
            border: '1px solid var(--ln)',
          }}
        >
          <img
            src={course.image}
            alt={course.name}
            style={{ width: '100%', maxHeight: '340px', objectFit: 'cover', display: 'block' }}
          />
        </div>

        <div className="two" style={{ marginTop: '44px' }}>
          <div>
            <h3 style={{ marginBottom: '10px' }}>Curriculum outline</h3>
            <p className="note">Course topics from foundational workflows to practical project application.</p>
            {course.modules.map((m, i) => (
              <div key={m} className="dm">
                <b>0{i + 1}</b>
                {m}
              </div>
            ))}

            <h3 style={{ margin: '34px 0 12px' }}>Skills developed</h3>
            <div className="tp">
              {course.topics.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <p style={{ color: 'var(--mu)' }}>Batch dates and fees: contact our team for current details.</p>
          </div>

          <div>
            <h3 style={{ marginBottom: '14px' }}>Enquire about {course.name}</h3>
            <p className="note">Use our enquiry form and our team will respond with schedule options.</p>
            <p style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link className="btn p" to={`/contact?enquiry=course&course=${encodeURIComponent(course.slug)}`}>
                Enquire Now
              </Link>
              {labUrl && (
                <a className="btn" href={labUrl}>
                  Open Interactive Showcase →
                </a>
              )}
            </p>

            <h3 style={{ margin: '34px 0 12px' }}>Related courses</h3>
            {related.map((r) => (
              <p key={r.slug}>
                <Link to={`/courses/${encodeURIComponent(r.slug)}`} style={{ color: 'var(--or)' }}>
                  {r.name} →
                </Link>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
