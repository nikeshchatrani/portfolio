import React, { useCallback } from 'react';
import { useHistory } from 'react-router-dom';
import '../styles/back-button.scss';

// Returns to the page the visitor came from, or to Work when they landed here directly.
export function useGoBack() {
  const history = useHistory();
  return useCallback(() => {
    if (history.location.key) {
      history.goBack();
    } else {
      history.push('/my-work');
    }
  }, [history]);
}

// The standalone case study files carry their own back link; this makes it act like the button.
export function connectBackLink(page, goBack) {
  const link = page && page.querySelector('.back-link');
  if (link) {
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) {
        return;
      }
      event.preventDefault();
      goBack();
    };
  }
}

function BackButton(props) {
  const goBack = useGoBack();
  return (
    <button className="back-button" type="button" onClick={goBack} {...props}>
      <svg viewBox="0 0 8 12" aria-hidden="true">
        <path d="M7 1 2 6l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Back
    </button>
  );
}

export default BackButton;
