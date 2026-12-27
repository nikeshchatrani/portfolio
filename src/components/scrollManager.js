import { useLayoutEffect, useRef } from 'react';
import { useHistory, useLocation } from 'react-router-dom';

// The homepage answers to both addresses and handles its own scrolling between them.
const pageOf = pathname => (pathname === '/contact-us' ? '/' : pathname);

// Opens each new page at the top. Back and forward keep the browser's own position.
function ScrollManager() {
  const { pathname } = useLocation();
  const history = useHistory();
  const previousPage = useRef(pageOf(pathname));

  useLayoutEffect(() => {
    const page = pageOf(pathname);
    if (page !== previousPage.current && history.action !== 'POP') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    previousPage.current = page;
  }, [pathname, history]);

  return null;
}

export default ScrollManager;
