import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 1800;

/** A number that counts up from zero once, when it scrolls into view. */
const CountUp = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start: number | undefined;
        const step = (now: number) => {
          start ??= now;
          const progress = Math.min((now - start) / DURATION_MS, 1);
          // Fast at first, then slowing down towards the final number.
          setShown(Math.round(value * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 1 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true" className="tabular-nums">{shown}{suffix}</span>
      {/* Screen readers get the final number, not the counting. */}
      <span className="sr-only">{value}{suffix}</span>
    </span>
  );
};

export default CountUp;
