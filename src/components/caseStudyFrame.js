import React, { useCallback, useEffect, useRef } from 'react';
import Navigation from './navigation';
import { connectBackLink, useGoBack } from './backButton';
import '../styles/case-study.scss';

// Shows a standalone case study page at full height, under the site menu.
function CaseStudyFrame({ file, title }) {
  const frame = useRef(null);
  const goBack = useGoBack();

  const resize = useCallback(() => {
    const page = frame.current && frame.current.contentDocument;
    if (page && page.body) {
      frame.current.style.height = `${page.body.scrollHeight}px`;
    }
  }, []);

  const onLoad = () => {
    resize();
    connectBackLink(frame.current.contentDocument, goBack);
    const { fonts } = frame.current.contentDocument;
    if (fonts) {
      fonts.ready.then(resize);
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [resize]);

  return (
    <div className="case-study-frame-page">
      <Navigation />
      <iframe
        ref={frame}
        className="cs-frame"
        src={`${process.env.PUBLIC_URL}/case-studies/${file}.html`}
        title={title}
        onLoad={onLoad}
        scrolling="no"
      />
    </div>
  );
}

export default CaseStudyFrame;
