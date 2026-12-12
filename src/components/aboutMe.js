import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/about-me.scss';
import aboutMe from '../img/aboutMe.png';
import Resume from '../files/resume.pdf';

function AboutMe({ ele }) {
  return (
    <section ref={ele} className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="hero-eyebrow">
          PRODUCT AND DESIGN LEADER <span aria-hidden="true">·</span> PRODUCT OWNER <span aria-hidden="true">·</span> TEAM BUILDER
        </p>
        <h1 id="hero-heading">
          Products people trust,
          <span>teams that build them.</span>
        </h1>
        <p className="hero-description">
          I build products and teams that turn complex problems into AI-native
          experiences that ship. With 14+ years in product design, I bring
          strategy, customer insight, and delivery together.
        </p>
        <div className="hero-actions">
          <Link className="primary-action" to="/my-work">
            See my work <span aria-hidden="true">↓</span>
          </Link>
          <a className="secondary-action" href={Resume} download="dhanashree_chatrani_resume">
            Resume <span aria-hidden="true">↗</span>
          </a>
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
        <div className="availability-card">
          <span className="status-dot" aria-hidden="true" />
          <span>
            <strong>Open to new roles</strong>
            <small>Director-level product and design</small>
          </span>
        </div>
        <span className="experience-note">14+ years building better experiences</span>
      </div>
    </section>
  );
}

export default AboutMe;
