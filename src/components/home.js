import React, { useEffect, useRef } from 'react';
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
    description: 'Concept, user stories, roadmap and ship-room calls. I carry outcomes, not just screens.'
  },
  {
    title: 'Build the team',
    description: 'End-to-end ownership and clear role profiles help people grow as teams scale.'
  },
  {
    title: 'Govern the system',
    description: 'One pattern library across product suites, with design debt and accessibility addressed together.'
  },
  {
    title: 'Build with AI',
    description: 'AI across research, prototyping, code and testing, with designers shipping alongside engineers.'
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

const skills = [
  'Product and design leadership',
  'Product ownership and roadmaps',
  'Team building and coaching',
  'AI-enabled delivery',
  'Design systems',
  'Customer research',
  'Accessibility and inclusive design',
  'Figma · Cursor · Claude'
];

function Home() {
  const location = useLocation();
  const top = useRef(null);
  const portfolio = useRef(null);
  const contactUs = useRef(null);
  const leadership = useRef(null);

  useEffect(() => {
    let target;
    if (location.pathname === '/my-work') {
      target = portfolio;
    } else if (location.pathname === '/contact-us') {
      target = contactUs;
    } else if (location.hash === '#top') {
      target = top;
    } else if (location.hash === '#lead') {
      target = leadership;
    }

    if (target && target.current) {
      window.scrollTo({
        top: target.current.offsetTop,
        left: target.current.offsetLeft,
        behavior: 'smooth'
      });
    }
  }, [location]);

  return (
    <div className="app">
      <React.Fragment>
        <CssBaseline />
        <Container maxWidth={false} disableGutters={true}>
          <div ref={top} id="top">
            <Navigation />
            <AboutMe />
          </div>

          <div className="company-band" aria-label="Organizations I have worked with">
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
              <strong>6</strong>
              <span>product suites brought into one ERP experience</span>
            </div>
            <div className="impact-item">
              <strong>~2 months</strong>
              <span>from concept to a live product</span>
            </div>
            <div className="impact-item">
              <strong>7–10</strong>
              <span>person product and design team built from the ground up</span>
            </div>
          </section>

          <Portfolio ele={portfolio} />

          <section ref={leadership} id="lead" className="leadership-section" aria-labelledby="leadership-title">
            <p className="section-eyebrow">HOW I LEAD</p>
            <h2 id="leadership-title">Product owner, team builder, system governor.</h2>
            <div className="leadership-list">
              {leadershipPrinciples.map((principle, index) => (
                <article className="leadership-row" key={principle.title}>
                  <div className="leadership-heading">
                    <span className="leadership-number">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{principle.title}</h3>
                  </div>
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
                  on the ERP program.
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

          <section className="markets-section" aria-labelledby="markets-title">
            <p className="section-eyebrow">WHERE I HAVE BUILT</p>
            <h2 id="markets-title">Built across markets, with a practice to match.</h2>
            <div className="markets-grid">
              <article className="market-card market-overview">
                <h3>Built across markets</h3>
                <p>
                  From UK banking and enterprise portals to global money
                  transfer and government software, I have led products for
                  people in very different contexts and levels of digital confidence.
                </p>
                <p>English, Hindi and Marathi fluent; working German.</p>
              </article>
              <article className="market-card market-skills">
                <h3>Skills and practice</h3>
                <ul>
                  {skills.map(skill => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            </div>
          </section>

          <ContactUs ele={contactUs} />
        </Container>
      </React.Fragment>
    </div>
  );
}

export default Home;
