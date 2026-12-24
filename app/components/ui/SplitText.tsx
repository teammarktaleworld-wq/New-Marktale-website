'use client';

import { useEffect, useRef } from 'react';

interface SplitTextProps {
  /** Plain text only. */
  children: string;
  /** For headlines at the top of a page: plays from CSS as soon as the page paints. */
  onLoad?: boolean;
  /** Position of the first word in a longer sequence. */
  start?: number;
}

/**
 * A headline whose words rise out of the line. The server sends it readable, and only
 * headlines still below the screen are tucked away, so slow JavaScript never hides text.
 */
export default function SplitText({ children, onLoad = false, start = 0 }: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (onLoad || !el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.split = 'wait';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.split = 'play';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.split;
    };
  }, [onLoad]);

  return (
    <span ref={ref} className="split" data-split={onLoad ? 'play' : undefined}>
      {children.split(' ').map((text, i, all) => (
        <span key={i}>
          <span className="split-mask">
            <span className="split-word" style={{ '--i': start + i } as React.CSSProperties}>
              {text}
            </span>
          </span>
          {i < all.length - 1 && ' '}
        </span>
      ))}
    </span>
  );
}
