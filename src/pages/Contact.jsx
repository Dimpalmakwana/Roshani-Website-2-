import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES, COURSES, ORGANIZED_SERVICES } from '../data/siteData';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('enquiry') === 'service' ? 'service' : 'course';
  const initialCourseSlug = searchParams.get('course') || '';
  const initialServiceSlug = searchParams.get('service') || '';

  const [enquiryType, setEnquiryType] = useState(initialType);
  const [courseType, setCourseType] = useState('');
  const [courseSlug, setCourseSlug] = useState('');
  const [serviceSlug, setServiceSlug] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState('');
  const [msg, setMsg] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Inquiry – Roshani Technologies';
  }, []);

  useEffect(() => {
    if (initialType === 'course' && initialCourseSlug) {
      const found = COURSES.find((c) => c.slug === initialCourseSlug);
      if (found) {
        setEnquiryType('course');
        setCourseType(found.category);
        setCourseSlug(found.slug);
      }
    } else if (initialType === 'service' && initialServiceSlug) {
      const found = ORGANIZED_SERVICES.find((s) => s[2] === initialServiceSlug);
      if (found) {
        setEnquiryType('service');
        setServiceSlug(found[2]);
      }
    }
  }, [initialType, initialCourseSlug, initialServiceSlug]);

  const filteredCourses = useMemo(
    () => (courseType ? COURSES.filter((c) => c.category === courseType) : []),
    [courseType]
  );

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'Enter your name';
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = 'Valid email required';
    if (!/^[+\d][\d\s-]{7,15}$/.test(phone.trim())) next.phone = 'Valid phone required';

    if (enquiryType === 'course') {
      if (!courseType) next.courseType = 'Select a category';
      else if (!courseSlug) next.course = 'Select a course';
    } else if (!serviceSlug) {
      next.service = 'Select a service';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setStatus(null);
    const payload = {
      type: enquiryType,
      data: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        msg: msg.trim(),
        ...(enquiryType === 'course'
          ? {
              courseCategory: courseType,
              courseSlug,
              course: COURSES.find((c) => c.slug === courseSlug)?.name || courseSlug,
              mode,
            }
          : {
              serviceSlug,
              service: ORGANIZED_SERVICES.find((s) => s[2] === serviceSlug)?.[0] || serviceSlug,
            }),
      },
    };

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        setStatus({
          ok: false,
          text: 'Enquiry submission requires configuring the /api/enquiries backend endpoint. Please call +91 94087 88205 or email roshani@roshani.net directly.',
        });
        return;
      }
      const data = await res.json().catch(() => ({}));
      setStatus({ ok: true, text: data.message || "Thank you. We'll be in touch soon." });
      setName('');
      setEmail('');
      setPhone('');
      setMode('');
      setMsg('');
      setCourseType('');
      setCourseSlug('');
      setServiceSlug('');
    } catch {
      setStatus({
        ok: false,
        text: 'Enquiry submission requires configuring the /api/enquiries backend endpoint. Please call +91 94087 88205 or email roshani@roshani.net directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fromCourse = initialType === 'course' && Boolean(initialCourseSlug);

  return (
    <section id="page-contact" className="page-view iq-page is-react-page">
      <div className="iq-page-inner">
        <Link className="iq-back" id="enquiry-back" to={fromCourse ? '/services?tab=training' : '/'}>
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11 14L6 9l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{fromCourse ? 'Back to Services' : 'Back to Home'}</span>
        </Link>

        <div className="iq-layout">
          <div className="iq-panel-left">
            <div className="iq-eyebrow">Send Inquiry</div>
            <h2 className="iq-heading">
              Inquiry for
              <br />
              your goals.
            </h2>
            <p className="iq-desc">Fill in the form and our team will get back to you within one business day.</p>
            <div className="iq-badges">
              <span className="iq-badge">📍 Vadodara, Gujarat</span>
              <span className="iq-badge">📞 +91 94087 88205</span>
            </div>
          </div>

          <div className="iq-panel-right">
            <div className="iq-form-header">
              <span className="iq-form-title" id="iq-form-title">
                {enquiryType === 'service' ? 'Service Enquiry' : 'Course Enquiry'}
              </span>
            </div>

            <form id="qa" className="iq-form2" noValidate onSubmit={handleSubmit}>
              <div className="iq-row">
                <div className="iq-field">
                  <label htmlFor="iq-name"><span className="iq-label-icon">👤</span> Full Name</label>
                  <input
                    id="iq-name"
                    name="name"
                    type="text"
                    placeholder="John Smith"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <span className="er" aria-live="polite">{errors.name || ''}</span>
                </div>
                <div className="iq-field">
                  <label htmlFor="iq-email"><span className="iq-label-icon">✉️</span> Email Address</label>
                  <input
                    id="iq-email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <span className="er" aria-live="polite">{errors.email || ''}</span>
                </div>
              </div>

              <div className="iq-row">
                <div className="iq-field">
                  <label htmlFor="iq-phone"><span className="iq-label-icon">📱</span> Phone Number</label>
                  <div className="iq-phone-wrap">
                    <span className="iq-phone-prefix">+91</span>
                    <input
                      id="iq-phone"
                      name="phone"
                      type="tel"
                      placeholder="94087 88205"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <span className="er" aria-live="polite">{errors.phone || ''}</span>
                </div>
                <div className="iq-field">
                  <label htmlFor="iq-mode"><span className="iq-label-icon">🎓</span> Learning Mode</label>
                  <div className="iq-select-wrap">
                    <select id="iq-mode" name="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
                      <option value="">Not sure yet</option>
                      <option value="Classroom">Classroom</option>
                      <option value="Online">Online</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="iq-field">
                <label htmlFor="iq-enquiry-type"><span className="iq-label-icon">🗂️</span> Enquiry Category</label>
                <div className="iq-select-wrap">
                  <select
                    id="iq-enquiry-type"
                    name="enquiryType"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                  >
                    <option value="course">Course Enquiry</option>
                    <option value="service">Service Enquiry</option>
                  </select>
                </div>
              </div>

              {enquiryType === 'course' && (
                <>
                  <div className="iq-field iq-course-type-row" id="iq-course-type-field">
                    <label htmlFor="iq-course-type"><span className="iq-label-icon">🗂️</span> Course Category</label>
                    <div className="iq-select-wrap">
                      <select
                        id="iq-course-type"
                        name="courseType"
                        value={courseType}
                        onChange={(e) => {
                          setCourseType(e.target.value);
                          setCourseSlug('');
                        }}
                      >
                        <option value="">Choose a category…</option>
                        <option value={CATEGORIES.PDM}>{CATEGORIES.PDM}</option>
                        <option value={CATEGORIES.AEC}>{CATEGORIES.AEC}</option>
                        <option value={CATEGORIES.SPECIAL}>{CATEGORIES.SPECIAL}</option>
                      </select>
                    </div>
                    <span className="er" aria-live="polite">{errors.courseType || ''}</span>
                  </div>

                  {courseType && (
                    <div className="iq-field iq-course-row" id="iq-course-wrap" style={{ display: 'flex' }}>
                      <label htmlFor="iq-course"><span className="iq-label-icon">📚</span> Select Course</label>
                      <div className="iq-select-wrap">
                        <select
                          id="iq-course"
                          name="course"
                          value={courseSlug}
                          onChange={(e) => setCourseSlug(e.target.value)}
                        >
                          <option value="">Choose a course…</option>
                          {filteredCourses.map((c) => (
                            <option key={c.slug} value={c.slug}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                      <span className="er" aria-live="polite">{errors.course || ''}</span>
                    </div>
                  )}
                </>
              )}

              {enquiryType === 'service' && (
                <div className="iq-field" id="iq-service-wrap" style={{ display: 'flex' }}>
                  <label htmlFor="iq-service"><span className="iq-label-icon">🛠️</span> Select Service</label>
                  <div className="iq-select-wrap">
                    <select
                      id="iq-service"
                      name="service"
                      value={serviceSlug}
                      onChange={(e) => setServiceSlug(e.target.value)}
                    >
                      <option value="">Select a service…</option>
                      {ORGANIZED_SERVICES.map(([label, , slug]) => (
                        <option key={slug} value={slug}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <span className="er" aria-live="polite">{errors.service || ''}</span>
                </div>
              )}

              <div className="iq-field">
                <label htmlFor="iq-msg">
                  <span className="iq-label-icon">💬</span> Message <span className="iq-opt">(optional)</span>
                </label>
                <textarea
                  id="iq-msg"
                  name="msg"
                  rows={2}
                  placeholder="Anything else you'd like us to know…"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                />
              </div>

              {status && (
                <div className="iq-status" aria-live="polite">
                  <div className={status.ok ? 'ok' : 'er'}>{status.text}</div>
                </div>
              )}

              <button className="btn p iq-submit" type="submit" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send Enquiry'}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
