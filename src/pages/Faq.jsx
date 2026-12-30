import { useEffect } from 'react';
import { FAQ_ITEMS } from '../data/siteData';

export default function Faq() {
  useEffect(() => {
    document.title = 'FAQ – Roshani Technologies';
  }, []);

  return (
    <section id="page-faq" className="page-view">
      <div className="w">
        <div className="eyebrow">FAQ</div>
        <h2 style={{ marginBottom: '24px' }}>Frequently asked questions.</h2>

        <div className="faq-community-banner">
          <div>
            <div className="eyebrow" style={{ marginBottom: '6px', color: '#F59E0B' }}>
              ROSHANI COMMUNITY
            </div>
            <h3>Ask questions, join quizzes &amp; earn rewards.</h3>
            <p>
              Explore the Roshani Community forum, knowledge base, Quiz Arena, leaderboards, and rewards store.
            </p>
          </div>
          <a className="btn p" href="/community.html">
            Open Roshani Community →
          </a>
        </div>

        {FAQ_ITEMS.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
