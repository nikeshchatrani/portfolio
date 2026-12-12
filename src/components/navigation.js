import React from 'react';
import '../styles/navigation.scss';
import Resume from '../files/resume.pdf';
import { Link as RouterLink } from 'react-router-dom';

function Navigation ({ showAboutMe = true }) {
  return (
    <header className="site-header">
      <RouterLink className="site-name" to="/#top" aria-label="Dhanashree Chatrani, home">
        Dhanashree Chatrani<span>.</span>
      </RouterLink>
      <nav className="site-navigation" aria-label="Main navigation">
        <ul>
          {showAboutMe && (
            <li><RouterLink to="/more-about-me">About</RouterLink></li>
          )}
          <li><RouterLink to="/my-work">Work</RouterLink></li>
          <li><RouterLink to="/#lead">Leadership</RouterLink></li>
          <li><RouterLink to="/contact-us">Contact</RouterLink></li>
          <li>
            <a className="resume-link" href={Resume} download="dhanashree_chatrani_resume">
              Resume <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;