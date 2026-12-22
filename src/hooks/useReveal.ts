import { useEffect, useRef, useState } from 'react';

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const revealIfInOrAboveViewport = () => {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveViewport()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -12px 0px' }
    );

    observer.observe(element);

    const onScrollOrHash = () => {
      if (revealIfInOrAboveViewport()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollOrHash);
        window.removeEventListener('hashchange', onScrollOrHash);
      }
    };

    window.addEventListener('scroll', onScrollOrHash, { passive: true });
    window.addEventListener('hashchange', onScrollOrHash);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrHash);
      window.removeEventListener('hashchange', onScrollOrHash);
    };
  }, []);

  return { ref, isVisible };
}
