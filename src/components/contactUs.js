import React from 'react';
import '../styles/contactUs.scss';

const rotatingWords = ['build', 'lead', 'ship'];

function ContactUs({ ele }) {
  return (
    <section ref={ele} id="connect" className="contact-section" aria-labelledby="contact-title">
      <p className="contact-eyebrow">PRODUCT AND TEAM LEADERSHIP</p>
      <h2 id="contact-title" aria-label="Hire me to build, lead, and ship your next chapter">
        Hire me to{' '}
        <span className="rotating-words">
          {rotatingWords.map(word => <span key={word}>{word}</span>)}
        </span>{' '}
        your next chapter
      </h2>
      <div className="contact-links">
        <a href="mailto:dhanashree.gaikwad17@gmail.com">
          Let's connect
        </a>
        <a href="https://www.linkedin.com/in/dhanashree-chatrani-76443753/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
      <p className="copyright">© 2026 Dhanashree Chatrani</p>
    </section>
  );
}

export default ContactUs;
