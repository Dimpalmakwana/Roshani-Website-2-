import { Link } from 'react-router-dom';
import { FOOTER_SOCIALS } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="w fg">
        <div className="ft-brand-column">
          <div className="ft-brand">
            <a href="#top" onClick={scrollToTop} className="ft-logo-wrap">
              <img
                src="/assets/images/roshani-logo.jpeg"
                alt="Roshani Technologies Logo"
                className="ft-logo"
              />
            </a>
            <p className="ft-description">
              Engineering technology solutions, technical consultancy, and CAD, BIM &amp; product design training in
              Vadodara.
            </p>
          </div>
        </div>

        <div className="ft-column">
          <h2 className="ft-column-heading">Explore</h2>
          <ul className="ft-list">
            <li><Link to="/" data-route="/">Home</Link></li>
            <li><Link to="/services" data-route="/services">Services</Link></li>
            <li><Link to="/blogs" data-route="/blogs">Blogs</Link></li>
            <li><Link to="/faq" data-route="/faq">FAQ</Link></li>
            <li><Link to="/contact" data-route="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="ft-column">
          <h2 className="ft-column-heading">Contact</h2>
          <ul className="ft-list ft-contact-list">
            <li>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Technology+Park+Roshani%2C+near+Karelibaug+Water+Tank%2C+Vadodara%2C+Gujarat%2C+India"
                target="_blank"
                rel="noopener noreferrer"
              >
                Technology Park Roshani, near Karelibaug Water Tank, Vadodara, Gujarat, India
              </a>
            </li>
            <li>
              <a href="tel:+919375805150">+91 93758 05150</a>
            </li>
            <li>
              <a href="mailto:roshani@roshani.net">roshani@roshani.net</a>
            </li>
          </ul>
        </div>

        <div className="ft-column ft-social-column">
          <h2 className="ft-column-heading">Follow Us</h2>
          <div className="ft-social-links" aria-label="Social media links">
            <a
              href={FOOTER_SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn — Roshani Technologies"
              title="Visit Roshani Technologies on LinkedIn"
            >
              <svg className="ft-social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect width="24" height="24" rx="4" fill="#0A66C2" />
                <circle cx="6.8" cy="7" r="1.6" fill="#fff" />
                <path
                  fill="#fff"
                  d="M5.3 9.4h3v9.3h-3zm5 0h2.9v1.3c.7-1 1.7-1.6 3.3-1.6 2.8 0 3.7 1.7 3.7 4.5v5.1h-3v-4.6c0-1.3-.2-2.4-1.7-2.4s-2.2 1-2.2 2.5v4.5h-3z"
                />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href={FOOTER_SOCIALS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram — Roshani Technologies"
              title="Visit Roshani Technologies on Instagram"
            >
              <svg className="ft-social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <defs>
                  <linearGradient
                    id="instagram-brand-gradient"
                    x1="2"
                    y1="22"
                    x2="22"
                    y2="2"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FFB13D" />
                    <stop offset=".48" stopColor="#E1306C" />
                    <stop offset="1" stopColor="#833AB4" />
                  </linearGradient>
                </defs>
                <rect x="1" y="1" width="22" height="22" rx="6.5" fill="url(#instagram-brand-gradient)" />
                <rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.6" fill="none" stroke="#fff" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="2.8" fill="none" stroke="#fff" strokeWidth="1.8" />
                <circle cx="17.1" cy="6.9" r="1.1" fill="#fff" />
              </svg>
              <span>Instagram</span>
            </a>

            <a
              href={FOOTER_SOCIALS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook — Roshani Computer Services"
              title="Visit Roshani Computer Services on Facebook"
            >
              <svg className="ft-social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect width="24" height="24" rx="4" fill="#1877F2" />
                <path
                  fill="#fff"
                  d="M13.5 21v-7.5H16l.4-2.9h-2.9V8.7c0-.8.3-1.4 1.5-1.4h1.5V4.7c-.8-.1-1.6-.2-2.4-.2-2.4 0-4 1.5-4 4.1v2.1H7.5v2.9h2.6V21z"
                />
              </svg>
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>

      <div className="w ft-bottom">
        <span>© {year} Roshani Technologies Pvt. Ltd. All rights reserved.</span>
      </div>
    </footer>
  );
}
