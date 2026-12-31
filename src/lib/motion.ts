import { useEffect, useState, type RefObject } from 'react';

/** True when the person has asked their device for less motion or less data. */
export function prefersStill(): boolean {
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

/** Whether at least `share` of the element is on screen. Stays false where the browser can't tell. */
export function useOnScreen(ref: RefObject<Element | null>, share: number): boolean {
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting && entry.intersectionRatio >= share),
      { threshold: [0, share] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, share]);
  return onScreen;
}
