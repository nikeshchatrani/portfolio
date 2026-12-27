import React from 'react';
import '../styles/moreAboutMe.scss';
import Portrait from '../img/about-page.jpeg';
import Navigation from './navigation';

function LineIcon({ name }) {
  const icons = {
    code: (
      <>
        <path d="M8.5 7 3 12l5.5 5" />
        <path d="m15.5 7 5.5 5-5.5 5" />
        <path d="m13.5 4-3 16" />
      </>
    ),
    people: (
      <>
        <circle cx="8" cy="8" r="3" />
        <circle cx="16" cy="8" r="3" />
        <path d="M3 20v-2c0-3.3 2.2-6 5-6s5 2.7 5 6v2" />
        <path d="M13 14.5c.7-.8 1.7-1.5 3-1.5 2.8 0 5 2.7 5 6v1" />
      </>
    ),
    bolt: <path d="M13.5 2 5 13h6l-.5 9L19 10h-6l.5-8Z" />,
    shield: (
      <>
        <path d="M12 3 20 6v5c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
    bank: (
      <>
        <path d="M3 10h18M5 10v7M9 10v7M15 10v7M19 10v7M3 20h18M12 3l9 5H3l9-5Z" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    journey: (
      <>
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="18" cy="18" r="2" />
        <path d="M8 18h5a5 5 0 0 0 5-5V8M6 16v-4a4 4 0 0 1 4-4h6" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10M10 20V5M16 20v-7M22 20V8" />
        <path d="M2 20h21" />
      </>
    ),
    wrench: (
      <>
        <path d="M14.5 6.5a4 4 0 0 0-5-5L12 4l-3 3-2.5-2.5a4 4 0 0 0 5 5L19 17a2.1 2.1 0 0 1-3 3l-7.5-7.5" />
      </>
    ),
    stack: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    learning: (
      <>
        <path d="m3 10 9-5 9 5-9 5-9-5Z" />
        <path d="M7 12v5c2.8 2 7.2 2 10 0v-5" />
      </>
    ),
    sprout: (
      <>
        <path d="M12 21v-9M12 12C8 12 5 9 5 5c4 0 7 3 7 7ZM12 15c4 0 7-3 7-7-4 0-7 3-7 7Z" />
      </>
    )
  };

  return (
    <svg className="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

const journey = [
  {
    period: '2012–2019',
    title: 'Hands-on craft',
    text: 'Enterprise applications across banking, healthcare and IoT, with hands-on research and interaction design at the centre.'
  },
  {
    period: '2019–2024',
    title: 'Design leadership',
    text: 'Global financial services, leading work across eKYC, design systems, kiosk experiences and accessibility.'
  },
  {
    period: '2024–Now',
    title: 'Product ownership',
    text: 'Public-sector software, expanding into product ownership, ERP transformation and taking product from concept to production.',
    current: true
  }
];

const principles = [
  {
    icon: 'code',
    title: 'Embedded, not siloed',
    text: 'I work closely with engineering throughout delivery, contributing beyond design files and into implementation.'
  },
  {
    icon: 'people',
    title: 'Customer truth over opinion',
    text: 'I use customer conversations, previews and usage data to challenge assumptions and guide decisions.'
  },
  {
    icon: 'bolt',
    title: 'Speed with guardrails',
    text: 'I prototype quickly with AI tools and test early with customers. Shared standards, engineering reviews and quality checks keep the work reliable.'
  },
  {
    icon: 'shield',
    title: 'Honest status',
    text: 'I make progress, open questions and trade-offs visible. Trust comes from transparency, not just outcomes.'
  }
];

const strengths = [
  {
    title: 'Complex and regulated domains',
    text: 'Public-sector ERP across finance, procurement, HRIS, payroll and budget.'
  },
  {
    title: 'Product consistency at scale',
    text: 'Identifying design debt, harmonising experiences and creating reusable patterns across modules.'
  },
  {
    title: 'End-to-end journeys',
    text: 'Connecting complex workflows, from card swipe to bank and requisition to payment.'
  },
  {
    title: 'Evidence-led decisions',
    text: 'Combining customer feedback, usage analytics and iteration to validate hypotheses and prioritise gaps.'
  }
];

function MoreAboutMe() {
  return (
    <div className="about-page">
      <Navigation showAboutMe />

      <main>
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero-copy">
            <h1 id="about-title">A career shaped by complex problems, and the people solving them.</h1>
            <p>
              I began in hands-on UX, designing enterprise applications across banking, healthcare and IoT.
              Over time, my role grew from designing experiences to leading teams, shaping products and
              taking ideas into production.
            </p>
            <p>
              Today, as Senior Manager, Product Engineering at OpenGov, I identify customer needs, prototype
              with AI tools and validate ideas directly with customers. I build alongside engineers in the same
              codebase, then track how the product performs and act on feedback.
            </p>
          </div>
          <figure className="about-portrait">
            <div className="portrait-frame">
              <img src={Portrait} alt="Dhanashree Chatrani" />
            </div>
            <figcaption>Pune, India</figcaption>
          </figure>
        </section>

        <section className="career-section" aria-labelledby="career-title">
          <div className="career-heading">
            <p className="about-eyebrow">THE SHIFT</p>
            <h2 id="career-title">From hands-on craft to broader ownership.</h2>
          </div>
          <div className="career-timeline" aria-label="Career journey">
            {journey.map((chapter, index) => (
              <article className={`career-card${chapter.current ? ' current' : ''}`} key={chapter.period}>
                <p className="career-period">{chapter.period}</p>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="principles-section" aria-labelledby="principles-title">
          <div className="principles-heading">
            <p className="about-eyebrow">HOW I WORK</p>
            <h2 id="principles-title">Four principles behind the work.</h2>
          </div>
          <div className="principles-grid">
            {principles.map(principle => (
              <article className="principle-card" key={principle.title}>
                <span className="principle-icon" aria-hidden="true">
                  <LineIcon name={principle.icon} />
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="strengths-section" aria-labelledby="strengths-title">
          <div className="strengths-heading">
            <p className="about-eyebrow">WHERE I AM STRONGEST</p>
            <h2 id="strengths-title">The problems I know how to navigate.</h2>
          </div>
          <div className="strengths-grid">
            {strengths.map((strength, index) => (
              <article className="strength-card" key={strength.title}>
                <span className="strength-icon" aria-hidden="true">
                  <LineIcon name={index === 0 ? 'bank' : index === 1 ? 'layers' : index === 2 ? 'journey' : 'chart'} />
                </span>
                <h3>{strength.title}</h3>
                <p>{strength.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="toolkit-section" aria-labelledby="toolkit-title">
          <div className="toolkit-heading">
            <p className="about-eyebrow">TOOLKIT AND LEARNING</p>
            <h2 id="toolkit-title">Tools, practice and what I keep learning.</h2>
          </div>
          <div className="toolkit-grid">
            <article>
              <LineIcon name="wrench" />
              <h3>Tools</h3>
              <p>Figma, Cursor, Claude, Pendo, FullStory</p>
            </article>
            <article>
              <LineIcon name="stack" />
              <h3>Practice</h3>
              <p>Design systems, AI-assisted prototyping, product discovery</p>
            </article>
            <article>
              <LineIcon name="learning" />
              <h3>Learning</h3>
              <p>NN/g, Design Thinking, IDEO Design Kit</p>
            </article>
            <article>
              <LineIcon name="sprout" />
              <h3>Education</h3>
              <p>B.Computer Science, Symbiosis College</p>
            </article>
          </div>
        </section>

        <section className="about-closing" aria-labelledby="about-closing-title">
          <p>LET'S CONNECT</p>
          <div className="about-closing-content">
            <div>
              <h2 id="about-closing-title">Good work starts with a good conversation.</h2>
              <span>Interested in exchanging ideas or exploring what's next?</span>
            </div>
            <div className="about-closing-links">
              <a href="mailto:dhanashree.gaikwad17@gmail.com">Email</a>
              <a href="https://www.linkedin.com/in/dhanashree-chatrani-76443753/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default MoreAboutMe;