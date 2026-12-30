import { useEffect, useState } from 'react';

export default function Blogs() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ tone: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Engineering Blogs – Roshani Technologies';
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setStatus({ tone: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setStatus({ tone: '', text: '' });
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'newsletter',
          data: {
            email: trimmedEmail,
            name: name.trim(),
            source: 'blogs',
            subject: 'Roshani Newsletter Subscription',
            service: 'Newsletter',
          },
        }),
      });
      if (!res.ok) {
        setStatus({
          tone: 'error',
          text: 'Newsletter backend endpoint (/api/enquiries) is not configured in this local build yet.',
        });
        return;
      }
      setName('');
      setEmail('');
      setStatus({
        tone: 'success',
        text: 'Subscribed! You will now receive all emails and updates from Roshani Technologies.',
      });
    } catch {
      setStatus({
        tone: 'error',
        text: 'Newsletter backend endpoint (/api/enquiries) is not configured in this local build yet.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="page-blogs" className="page-view">
      <div className="w" id="blogsRoot">
        <div className="blog-head">
          <div>
            <div className="eyebrow">Knowledge &amp; Editorial</div>
            <h2 className="rv in">Engineering Blogs.</h2>
            <p style={{ color: 'var(--mu)', maxWidth: '56ch', margin: '10px 0 0' }}>
              Articles on CAD, BIM, product design, industrial automation and engineering careers contributed by
              faculty, trainers, students and industry professionals.
            </p>
          </div>
        </div>
        <p style={{ color: 'var(--mu)', marginTop: '24px' }}>
          Unable to load articles right now. The live <code>/api/blogs</code> endpoint returned no published articles
          when checked.
        </p>
      </div>

      <div className="w" id="blogsNewsletterSection">
        <div className="blog-newsletter">
          <div className="blog-nl-copy">
            <div className="eyebrow blog-nl-eyebrow">Newsletter</div>
            <h3>Join a newsletter.</h3>
            <p>
              Get all engineering insights, course &amp; batch updates, and announcements from Roshani Technologies
              straight to your inbox.
            </p>
          </div>
          <form id="blogNewsletterForm" className="blog-nl-form" noValidate onSubmit={handleSubscribe}>
            <div className="blog-nl-fields">
              <input
                type="text"
                id="blogNewsletterName"
                name="name"
                placeholder="Your name (optional)"
                autoComplete="name"
                maxLength={100}
                aria-label="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                id="blogNewsletterEmail"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                maxLength={254}
                required
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn p blog-nl-btn" id="blogNewsletterSubmit" disabled={submitting}>
                {submitting ? 'Subscribing...' : 'Join Newsletter →'}
              </button>
            </div>
            <p className="blog-nl-note">Receive all emails and updates from Roshani Technologies. No spam.</p>
            {status.text && (
              <div
                id="blogNewsletterStatus"
                className={`blog-nl-status${status.tone ? ` is-${status.tone}` : ''}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
