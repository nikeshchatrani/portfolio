import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/about-me.scss';
import aboutMe from '../img/aboutMe.png';

function AboutMe({ ele }) {
  return (
    <section ref={ele} className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="hero-eyebrow">
          PRODUCT &amp; DESIGN LEADER · 14+ YEARS OF EXPERIENCE
        </p>
        <h1 id="hero-heading">
          Products people trust,
          <span>teams that build them</span>
        </h1>
        <p className="hero-description">
          I build products and scale teams that turn complex problems into meaningful customer experiences. Combining product strategy, design leadership and AI-enabled execution to move from ideas to impact.
        </p>
        <div className="hero-actions">
          <Link className="primary-action" to="/my-work">
            See my work <span aria-hidden="true">↓</span>
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-card">
          <div className="portrait-frame">
            <img className="hero-portrait" src={aboutMe} alt="Dhanashree Chatrani" />
          </div>
          <p className="portrait-name">Dhanashree Chatrani</p>
          <p className="portrait-role">Product and Design Leader</p>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
