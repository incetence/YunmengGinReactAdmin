import { useEffect, useRef, useState } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number;
  delay?: number;
  startOnView?: boolean;
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function useCountUp({ end, duration = 1500, delay = 0, startOnView = false }: UseCountUpOptions) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    let rafId: number;
    let startTime: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.round(easeOutExpo(progress) * end));
      if (progress < 1) rafId = requestAnimationFrame(animate);
    };

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setTimeout(() => { rafId = requestAnimationFrame(animate); }, delay);
    };

    if (startOnView && ref.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) { start(); observer.disconnect(); }
        },
        { threshold: 0.3 },
      );
      observer.observe(ref.current);
      return () => { observer.disconnect(); cancelAnimationFrame(rafId); };
    }

    start();
    return () => cancelAnimationFrame(rafId);
  }, [end, duration, delay, startOnView]);

  return { count, ref };
}

export function formatNumber(num: number): string {
  return num.toLocaleString('en-US');
}
