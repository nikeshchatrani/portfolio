import React from 'react';
import '../styles/navigation.scss';
import Resume from '../files/resume.pdf';
import { Link as RouterLink, useLocation } from 'react-router-dom';

function Navigation ({ showAboutMe = true }) {
  const location = useLocation();
  const isAboutActive = location.pathname === '/more-about-me';
  const isWorkActive = [
    '/my-work',
    '/ai-experiences',
    '/erp-transformation',
    '/purchase-cards',
    '/bank-reconciliation'
  ].includes(location.pathname) || location.pathname.startsWith('/view-details/');
  const isLeadershipActive = location.pathname === '/leadership';

  return (
    <header className="site-header">
      <RouterLink className="site-name" to="/#top" aria-label="Dhanashree Chatrani, home">
        Dhanashree Chatrani<span>.</span>
      </RouterLink>
      <nav className="site-navigation" aria-label="Main navigation">
        <ul>
          {showAboutMe && (
            <li>
              <RouterLink
                className={`page-link${isAboutActive ? ' active-nav-link' : ''}`}
                data-label="About"
                to="/more-about-me"
                aria-current={isAboutActive ? 'page' : undefined}
              >
                About
              </RouterLink>
            </li>
          )}
          <li>
            <RouterLink
              className={`page-link${isWorkActive ? ' active-nav-link' : ''}`}
              data-label="Work"
              to="/my-work"
              aria-current={isWorkActive ? 'page' : undefined}
            >
              Work
            </RouterLink>
          </li>
          <li>
            <RouterLink
              className={`page-link${isLeadershipActive ? ' active-nav-link' : ''}`}
              data-label="Leadership"
              to="/leadership"
              aria-current={isLeadershipActive ? 'page' : undefined}
            >
              Leadership
            </RouterLink>
          </li>
          <li><RouterLink className="page-link" data-label="Contact" to="/contact-us">Contact</RouterLink></li>
          <li>
            <a className="resume-link" href={Resume} download="dhanashree_chatrani_resume">
              Resume
            </a>
          </li>
          <li>
            <RouterLink className="talk-link" to="/contact-us">
              Let's talk
            </RouterLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;