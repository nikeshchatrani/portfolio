import React, { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import CssBaseline from '@material-ui/core/CssBaseline';
import Container from '@material-ui/core/Container';
import '../styles/app.scss';
import '../styles/home.scss';
import AboutMe from './aboutMe';
import Portfolio from './portfolio';
import ContactUs from './contactUs';
import Navigation from './navigation';

const companies = [
  'OpenGov',
  'Western Union',
  'Lloyds Banking Group',
  'Credit Suisse',
  'World Bank',
  'Sanofi',
  'KPIT',
  'Cognizant'
];

const leadershipPrinciples = [
  {
    title: 'Own the product',
    description: 'Shape strategy, customer needs and outcomes, not just screens.'
  },
  {
    title: 'Build high-performing teams',
    description: 'Hire, mentor and empower teams to move with clarity.'
  },
  {
    title: 'Scale systems & experiences',
    description: 'Build design systems and ways of working that scale.'
  },
  {
    title: 'Build with AI',
    description: 'Use AI responsibly across research, prototyping and delivery.'
  }
];

const customerQuotes = [
  {
    quote: '“This is awesome.”',
    attribution: 'City Treasurer, city government, after a presentation of the new ERP'
  },
  {
    quote: '“The user interface is better, it is cleaner and more obvious.”',
    attribution: 'Procurement Officer, state human services agency'
  },
  {
    quote: '“A lot better than what we’re working with today.”',
    attribution: 'Customer, Purchase Cards research call'
  }
];

function LeadershipIcon({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M31.7 7.2c5.7-2.1 8.9-1.2 9.1-.9.3.3 1.1 3.5-.9 9.1-2.2 6-7.4 10.9-13.3 13.8l-8.9-8.9C20.7 14.6 25.7 9.4 31.7 7.2Z" />
        <circle cx="29.8" cy="17.3" r="4" />
        <path d="M17.7 20.3l-7.3 1.4-4 6.1 9.8-.4M26.7 29.3l-1.4 7.3-6.1 4 .4-9.8M15.7 32.3l-5.1 5.1M12.8 23.1l-5.1 5.1M31.7 16.3l7.6-7.6" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="14" r="6" />
        <circle cx="10" cy="18" r="4.5" />
        <circle cx="38" cy="18" r="4.5" />
        <path d="M15.5 37v-4.5c0-5.6 3.8-9.5 8.5-9.5s8.5 3.9 8.5 9.5V37H15.5Z" />
        <path d="M3.5 34.5v-2.8c0-4 2.7-6.7 6.5-6.7 2.1 0 3.8.7 5 2M44.5 34.5v-2.8c0-4-2.7-6.7-6.5-6.7-2.1 0-3.8.7-5 2" />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 6 42 14 24 22 6 14 24 6Z" />
        <path d="M6 22l18 8 18-8M6 30l18 8 18-8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="13" y="13" width="22" height="22" rx="4" />
      <rect x="20" y="20" width="8" height="8" rx="1.5" />
      <path d="M17 7v6M24 7v6M31 7v6M17 35v6M24 35v6M31 35v6M7 17h6M7 24h6M7 31h6M35 17h6M35 24h6M35 31h6" />
    </svg>
  );
}

function Home() {
  const location = useLocation();
  const top = useRef(null);
  const portfolio = useRef(null);
  const contactUs = useRef(null);
  const leadership = useRef(null);
  const hasOpened = useRef(false);

  useLayoutEffect(() => {
    let target;
    if (location.pathname === '/contact-us') {
      target = contactUs;
    } else if (location.hash === '#top') {
      target = top;
    } else if (location.hash === '#lead') {
      target = leadership;
    }

    if (target && target.current) {
      // Leave room for the menu, which stays at the top of the window.
      const header = document.querySelector('.site-header');
      const menuHeight = header.offsetHeight + parseFloat(getComputedStyle(header).top);
      window.scrollTo({
        top: target === top ? 0 : target.current.offsetTop - menuHeight,
        left: target.current.offsetLeft,
        // Glide only when already on this page; arriving from another page goes straight there.
        behavior: hasOpened.current ? 'smooth' : 'instant'
      });
    }
    hasOpened.current = true;
  }, [location]);

  return (
    <div className="app home-page">
      <React.Fragment>
        <CssBaseline />
        <Container className="home-content" maxWidth={false} disableGutters={true}>
          <Navigation />
          <div ref={top} id="top">
            <AboutMe />
          </div>

          <div className="company-band" aria-label="Companies and clients">
            <p className="company-label" aria-hidden="true">Companies and clients</p>
            <div className="company-track">
              <div className="company-list">
                {companies.map(company => <span key={company}>{company}<i aria-hidden="true">✦</i></span>)}
              </div>
              <div className="company-list" aria-hidden="true">
                {companies.map(company => <span key={company}>{company}<i>✦</i></span>)}
              </div>
            </div>
          </div>

          <section className="impact-section" aria-label="Selected career highlights">
            <div className="impact-item">
              <strong>$70M+</strong>
              <span>ARR influenced through product strategy and delivery</span>
            </div>
            <div className="impact-item">
              <strong>10 / 18</strong>
              <span>Design team talent hired and developed</span>
            </div>
            <div className="impact-item">
              <strong>6+</strong>
              <span>Product areas led across enterprise products</span>
            </div>
            <div className="impact-item">
              <strong>~ 3 months</strong>
              <span>From concept to delivery</span>
            </div>
          </section>

          <Portfolio ele={portfolio} />

          <section ref={leadership} id="lead" className="leadership-section" aria-labelledby="leadership-title">
            <div className="leadership-intro">
              <div>
                <p className="section-eyebrow">FROM DESIGNING EXPERIENCES TO BUILDING WHAT'S NEXT.</p>
                <h2 id="leadership-title">How I Lead</h2>
              </div>
            </div>
            <div className="leadership-list">
              {leadershipPrinciples.map((principle, index) => (
                <article className="leadership-card" key={principle.title}>
                  <span className="leadership-icon">
                    <LeadershipIcon index={index} />
                  </span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="voices-section" aria-labelledby="voices-title">
            <p className="section-eyebrow">WHAT LEADERS AND CUSTOMERS SAY</p>
            <div className="featured-quote">
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>
                <p id="voices-title">
                  Over the past year, Dhanashree built a strong UX team from the
                  ground up and led them to deliver outstanding work, especially
                  on the ERP programme.
                </p>
                <footer>Senior leadership feedback</footer>
              </blockquote>
            </div>
            <div className="customer-quotes">
              {customerQuotes.map(item => (
                <figure className="customer-quote" key={item.attribution}>
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>{item.attribution}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <ContactUs ele={contactUs} />
        </Container>
      </React.Fragment>
    </div>
  );
}

export default Home;
