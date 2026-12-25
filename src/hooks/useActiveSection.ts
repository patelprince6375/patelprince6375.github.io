import { useEffect, useState } from 'react';

/** Returns the id of the section crossing the upper part of the viewport, for navigation state. */
export function useActiveSection(ids: readonly string[], pathname: string): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? null : current));
        }
      },
      { rootMargin: '-30% 0px -69% 0px' },
    );
    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [ids, pathname]);

  return active;
}
