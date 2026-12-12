import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/portfolio.scss';

const earlierWork = [
  {
    id: 'dss',
    category: 'Western Union · Digital self-service',
    title: 'Digital Self-Service Portal',
    description: 'A self-service experience designed to make key customer tasks clear across app and web.'
  },
  {
    id: 'wuds',
    category: 'Western Union · Design system',
    title: 'Western Union Design System',
    description: 'A reusable library of components and patterns supporting consistent digital experiences.'
  },
  {
    id: 'ekyc',
    category: 'Western Union · Identity verification',
    title: 'eKYC Document Upload',
    description: 'A document-upload experience for digital identity verification across mobile and web.'
  },
  {
    id: 'navApp',
    category: 'KPIT · IoT and mobility',
    title: 'Navigation App for Bikers',
    description: 'A mobile navigation concept shaped around the needs and context of riders.'
  },
  {
    id: 'timesheet',
    category: 'Enterprise software · Timesheets',
    title: 'Enterprise Timesheet Report',
    description: 'An enterprise timesheet experience that makes reporting and approvals easier to review.'
  }
];

function CaseStudyCards({ projects, startNumber }) {
  return (
    <div className="case-study-grid">
      {projects.map((project, index) => (
        <article className="case-study-card" key={project.id}>
          <Link
            className="case-study-link"
            to={`/view-details/${project.id}`}
            aria-label={`Read case study: ${project.title}`}
          >
            <span className="case-study-category">
              {String(startNumber + index).padStart(2, '0')} · {project.category}
            </span>
            <span className="case-study-content">
              <span className="case-study-title">{project.title}</span>
              <span className="case-study-description">{project.description}</span>
              <span className="case-study-cta">Read case study <span aria-hidden="true">→</span></span>
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}

const Portfolio = ({ ele }) => (
  <section ref={ele} id="work" className="portfolio-wrapper" aria-labelledby="portfolio-title">
    <div className="portfolio-content">
      <div className="portfolio-heading">
        <div>
          <p className="section-eyebrow">CURRENT ROLE</p>
          <h2 className="portfolio-title" id="portfolio-title">
            Now: owning products and building teams at OpenGov
          </h2>
        </div>
        <p className="portfolio-intro">
          Building a product and design team, aligning product suites, and
          helping complex public-sector software work better for people.
        </p>
      </div>
      <div className="current-role-card">
        <span>PRODUCT AND DESIGN LEADERSHIP · OPENGOV</span>
        <p>
          Bringing product strategy, team building, and design systems together
          to ship thoughtful experiences at scale.
        </p>
      </div>

      <div className="portfolio-heading earlier-work-heading">
        <div>
          <p className="section-eyebrow">SELECTED CASE STUDIES</p>
          <h2 className="portfolio-title">Earlier work</h2>
        </div>
        <p className="portfolio-intro">
          Hands-on case studies across fintech, enterprise software, design
          systems, and mobility.
        </p>
      </div>
      <CaseStudyCards projects={earlierWork} startNumber={1} />
    </div>
  </section>
);

export default Portfolio;
