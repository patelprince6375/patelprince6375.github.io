import { useLayoutEffect } from 'react';

/**
 * Turns smooth scrolling off while a new page is being shown, so it opens in position instead of
 * gliding there. Links within a page are not affected, because their pathname does not change.
 * Call it above <ScrollRestoration>, whose own layout effect must run after this one.
 */
export function useInstantPageChange(pathname: string) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    // The browser applies the change to page scrolling only after a layout, so force one now.
    void root.offsetHeight;
    const frame = requestAnimationFrame(() => {
      root.style.scrollBehavior = '';
    });
    return () => {
      cancelAnimationFrame(frame);
      root.style.scrollBehavior = '';
    };
  }, [pathname]);
}
