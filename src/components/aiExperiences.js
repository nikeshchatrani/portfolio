import React, { useCallback, useEffect, useRef } from 'react';
import Navigation from './navigation';
import { connectBackLink, useGoBack } from './backButton';
import '../styles/ai-experiences.scss';

function AIExperiences() {
  const studyFrame = useRef(null);
  const goBack = useGoBack();

  const resizeStudy = useCallback(() => {
    const frame = studyFrame.current;
    const document = frame && frame.contentDocument;

    if (document) {
      frame.style.height = `${Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      )}px`;
    }
  }, []);

  const onLoad = () => {
    resizeStudy();
    connectBackLink(studyFrame.current.contentDocument, goBack);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    window.addEventListener('resize', resizeStudy);
    return () => window.removeEventListener('resize', resizeStudy);
  }, [resizeStudy]);

  return (
    <div className="ai-page">
      <Navigation />
      <main className="ai-content">
        <iframe
          ref={studyFrame}
          className="ai-study-frame"
          src="/case-studies/ai-experiences.html"
          title="AI experiences across products case study with animated prototypes"
          onLoad={onLoad}
          scrolling="no"
        />
      </main>
    </div>
  );
}

export default AIExperiences;
