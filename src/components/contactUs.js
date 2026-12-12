import React from 'react';
import '../styles/contactUs.scss';
import Resume from '../files/resume.pdf';

function ContactUs({ ele }) {
  return (
    <section ref={ele} id="connect" className="contact-section" aria-labelledby="contact-title">
      <p className="contact-eyebrow">PRODUCT AND TEAM LEADERSHIP</p>
      <h2 id="contact-title" aria-label="Hire me to build, lead, and ship your next chapter.">
        Hire me to <span>build</span>, lead, and ship your next chapter.
      </h2>
      <div className="contact-links">
        <a className="contact-email" href="mailto:dhanashree.gaikwad17@gmail.com">
          dhanashree.gaikwad17@gmail.com
        </a>
        <a href="https://www.linkedin.com/in/dhanashree-chatrani-76443753/" target="_blank" rel="noopener noreferrer">
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a href={Resume} download="dhanashree_chatrani_resume">
          Resume (PDF) <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="copyright">© 2026 Dhanashree Chatrani</p>
    </section>
  );
}

export default ContactUs;
