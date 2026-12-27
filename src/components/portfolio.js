import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/portfolio.scss';
import { ScreenPreview } from './caseStudyScreens';
import WUDSThumbnail from '../img/snapshots/wuds-card.png';
import DSSThumbnail from '../img/snapshots/dss-card.png';
import EKYCThumbnail from '../img/snapshots/ekyc-card.png';
import NavThumbnail from '../img/snapshots/nav-app-card.png';
import TimesheetThumbnail from '../img/snapshots/timesheet-card.png';

const featuredWork = [
  {
    id: 'ai-experiences',
    category: 'AI-enabled product experience',
    title: 'AI experiences across products',
    description: 'Designing practical AI workflows that help users complete complex work with greater clarity.'
  },
  {
    id: 'erp-transformation',
    category: 'ERP · Product transformation',
    title: 'ERP / product transformation',
    description: 'Aligning product suites and teams around a more cohesive public-sector software experience.'
  }
];

const earlierWork = [
  {
    id: 'purchase-cards',
    path: '/purchase-cards',
    title: 'Purchase Cards',
    description: 'From churn risk to ERP win: discovery, design and build, from PRD to production in about 3 months.'
  },
  {
    id: 'bank-reconciliation',
    path: '/bank-reconciliation',
    title: 'Bank Reconciliation',
    description: 'A fragile legacy tool replaced from the ground up, cutting month-end close from 10 to 7–8 days.'
  },
  {
    id: 'wuds',
    category: 'Western Union · Design system',
    title: 'Western Union Design System',
    description: 'A reusable library of components and patterns supporting consistent digital experiences.',
    thumbnail: WUDSThumbnail
  },
  {
    id: 'dss',
    category: 'Western Union · Digital self-service',
    title: 'Digital Self-Service Portal',
    description: 'A self-service experience designed to make key customer tasks clear across app and web.',
    thumbnail: DSSThumbnail
  },
  {
    id: 'ekyc',
    category: 'Western Union · Identity verification',
    title: 'eKYC Document Upload',
    description: 'A document-upload experience for digital identity verification across mobile and web.',
    thumbnail: EKYCThumbnail
  },
  {
    id: 'navApp',
    category: 'KPIT · IoT and mobility',
    title: 'Navigation App for Bikers',
    description: 'A mobile navigation app built around the needs and context of riders.',
    thumbnail: NavThumbnail
  },
  {
    id: 'timesheet',
    category: 'Enterprise software · Timesheets',
    title: 'Enterprise Timesheet Report',
    description: 'An enterprise timesheet experience that makes reporting and approvals easier to review.',
    thumbnail: TimesheetThumbnail
  }
];

const COLLAPSED_COUNT = 3;

function CaseStudyCards({ projects, expandable = true }) {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = !expandable || showAll ? projects : projects.slice(0, COLLAPSED_COUNT);

  return (
    <>
    <div className="case-study-grid project-disclosure">
      {visibleProjects.map((project, index) => (
        <article className="case-study-card" key={project.id}>
          <Link
            className="case-study-link"
            to={project.path || `/view-details/${project.id}`}
            aria-label={`Read case study: ${project.title}`}
          >
            <span className={`case-study-thumbnail${project.thumbnail ? ' has-picture' : ''}`}>
              {project.thumbnail ? <img src={project.thumbnail} alt="" /> : <ScreenPreview id={project.id} />}
            </span>
            <span className="case-study-content">
              <span className="case-study-title">{project.title}</span>
              <span className="case-study-description">{project.description}</span>
              <span className="case-study-cta">
                {project.id ? 'Read case study' : 'Project placeholder'}
                <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
        </article>
      ))}
    </div>
    {expandable && (
      <div className="project-actions">
        {projects.length > COLLAPSED_COUNT && (
          <button
            className="project-disclosure-button"
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll(current => !current)}
          >
            {showAll ? 'Show fewer projects' : `Show ${projects.length - COLLAPSED_COUNT} more projects`}
            <span aria-hidden="true">{showAll ? '−' : '+'}</span>
          </button>
        )}
        <Link className="view-all-work" to="/my-work">
          View all work <span aria-hidden="true">→</span>
        </Link>
      </div>
    )}
    </>
  );
}

function AIProjectThumbnail() {
  const isolateClip = event => {
    const document = event.currentTarget.contentDocument;
    const clip = document && document.querySelector('#insights .scr');

    if (!document || !clip) {
      throw new Error('Could not load the AI insights clip for the featured project.');
    }

    document.body.replaceChildren(clip);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.margin = '0';
    document.body.style.background = 'transparent';

    const style = document.createElement('style');
    style.textContent = `
      .scr { height: 150px; padding: 8px; border: 0; border-radius: 0; box-shadow: none; font-size: 9px; }
      .scr .bar { margin-bottom: 4px; }
      .scr > b { font-size: 11px !important; }
      .scr .kpis { gap: 4px; margin: 4px 0; }
      .scr .kpis div { padding: 4px; }
      .scr .kpis b { font-size: 12px; }
      .scr .bars { height: 20px; margin: 4px 0; }
      .scr .row { min-width: 0; padding: 2px 0; font-size: 9px; }
      .scr .sug { margin-top: 4px; padding: 5px; font-size: 9px; }
      .scr .cap, .scr .cur, .scr .t5 { display: none !important; }
    `;
    document.head.appendChild(style);
  };

  return (
    <iframe
      className="featured-ai-clip"
      src="/case-studies/ai-experiences.html"
      title="Animated AI insights prototype"
      tabIndex="-1"
      scrolling="no"
      onLoad={isolateClip}
    />
  );
}

function FeaturedWorkCards({ projects }) {
  return (
    <div className="case-study-grid featured-work-grid">
      {projects.map((project, index) => (
        <article className="case-study-card featured-work-card" key={project.title}>
          <Link
            className="case-study-link"
            to={project.id ? `/${project.id}` : '/my-work'}
            aria-label={`Read case study: ${project.title}`}
          >
            <span className={`featured-thumbnail featured-thumbnail-${index + 1}${project.id === 'ai-experiences' ? ' featured-thumbnail-ai' : ''}${project.id === 'erp-transformation' ? ' featured-thumbnail-erp' : ''}`} aria-hidden="true">
              {project.id === 'ai-experiences' ? <AIProjectThumbnail /> : project.id === 'erp-transformation' ? <ScreenPreview id="erp-transformation" /> : (
                <>
                  <span />
                  <span />
                  <span />
                </>
              )}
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

const Portfolio = ({ ele, fullPage = false }) => (
  <section
    ref={ele}
    id="work"
    className={`portfolio-wrapper${fullPage ? ' portfolio-page' : ''}`}
    aria-labelledby="portfolio-title"
  >
    <div className="portfolio-content">
      <div className="portfolio-heading">
        <div>
          {fullPage ? (
            <h1 className="portfolio-title" id="portfolio-title">Featured work</h1>
          ) : (
            <h2 className="portfolio-title" id="portfolio-title">Featured work</h2>
          )}
        </div>
        <p className="portfolio-intro">
          Product and design leadership for complex, public-sector software.
        </p>
      </div>
      <FeaturedWorkCards projects={featuredWork} />

      <div className="portfolio-heading earlier-work-heading">
        <div>
          <h2 className="portfolio-title">Products I've Helped Shape</h2>
        </div>
        <p className="portfolio-intro">
          Hands-on case studies across fintech, enterprise software, design
          systems, and mobility.
        </p>
      </div>
      <CaseStudyCards projects={earlierWork} expandable={!fullPage} />
    </div>
  </section>
);

export default Portfolio;
