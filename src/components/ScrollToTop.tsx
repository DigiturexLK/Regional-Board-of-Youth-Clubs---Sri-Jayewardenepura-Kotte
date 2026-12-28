import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Opens each page at the top. Without this, a new page keeps the scroll position of the last one.
 * Back and forward ("POP") keep the browser's own position, and links to a section (#…) go there.
 */
const ScrollToTop = () => {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== 'POP' && !hash) window.scrollTo(0, 0);
  }, [key, hash, navigationType]);

  return null;
};

export default ScrollToTop;
