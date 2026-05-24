import { useState, useEffect, useLayoutEffect, useRef } from 'react';

/* ---------- useReveal: IntersectionObserver-based scroll fade-up ---------- */
export function useReveal(options: IntersectionObserverInit = {}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);
  // Track revealed state in a ref so it persists across re-renders without
  // triggering extra renders. A plain ref (not state) is intentional.
  const revealed = useRef(false);

  // After every render, re-apply 'in' if the element was already revealed.
  // This is necessary because React's className reconciliation can strip
  // externally-added classes (e.g. when a sibling state change re-renders).
  useLayoutEffect(() => {
    if (revealed.current && ref.current) {
      (ref.current as Element).classList.add('in');
    }
  });

  useEffect(() => {
    const el = ref.current as Element | null;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            revealed.current = true;
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, ...options },
    );
    io.observe(el);
    return () => io.disconnect();
  // options object identity would re-run; pass primitives or memoize at call-site
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

/* ---------- useCounter: count from 0 → target when in view ---------- */
export function useCounter(
  target: number,
  durationMs = 1500,
): [number, React.MutableRefObject<HTMLDivElement | null>] {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const tick = (now: number) => {
              const t = Math.min(1, (now - start) / durationMs);
              const eased = 1 - Math.pow(1 - t, 3);
              setN(Math.round(target * eased));
              if (t < 1) requestAnimationFrame(tick);
              else setN(target);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, durationMs]);

  return [n, ref];
}

/* ---------- useScrollY ---------- */
export function useScrollY(): number {
  const [y, setY] = useState(
    typeof window !== 'undefined' ? window.scrollY : 0,
  );
  useEffect(() => {
    let raf: number | null = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setY(window.scrollY);
        raf = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return y;
}

/* ---------- useViewport ---------- */
export interface ViewportState {
  w: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

export function useViewport(): ViewportState {
  const [w, setW] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  );
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return {
    w,
    isMobile: w <= 540,
    isTablet: w > 540 && w <= 1100,
    isDesktop: w > 1100,
  };
}
