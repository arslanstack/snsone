/* =========================================================
   S&S Builders — shared library (hooks, Logo, Button, Icons)
   ========================================================= */
const { useState, useEffect, useRef, useCallback, useMemo, useLayoutEffect } = React;

/* ---------- useReveal: IntersectionObserver-based scroll fade-up ---------- */
function useReveal(options = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, ...options });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ---------- useCounter: count from 0 → value when in view ---------- */
function useCounter(target, durationMs = 1500) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / durationMs);
            const eased = 1 - Math.pow(1 - t, 3);
            setN(Math.round(target * eased));
            if (t < 1) requestAnimationFrame(tick);
            else setN(target);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, durationMs]);
  return [n, ref];
}

/* ---------- useScrollY ---------- */
function useScrollY() {
  const [y, setY] = useState(typeof window !== "undefined" ? window.scrollY : 0);
  useEffect(() => {
    let raf;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setY(window.scrollY);
        raf = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return y;
}

/* ---------- useViewport: w breakpoint ---------- */
function useViewport() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1440);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return { w, isMobile: w <= 540, isTablet: w > 540 && w <= 1100, isDesktop: w > 1100 };
}

/* ---------- Logo ---------- */
function Logo({ inverse = false }) {
  const fg = inverse ? "var(--color-paper)" : "var(--color-ink)";
  const acc = "var(--color-amber)";
  return (
    <a href="#top" className="nav-logo" aria-label="S&S Builders Trading Ltd home">
      <span className="mark" aria-hidden="true">S&amp;S</span>
      <span className="nav-logo-wordmark">
        <span className="name" style={{ color: fg }}>S&amp;S Builders</span>
        <span className="tag">TRADING · EST. 2018</span>
      </span>
    </a>
  );
}

/* ---------- Magnetic Button ---------- */
function MagneticButton({ as = "button", children, magnetic = true, className = "", ...rest }) {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    if (!magnetic) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  }, [magnetic]);
  const onLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "";
  }, []);
  const Tag = as;
  return (
    <Tag
      ref={ref}
      data-magnetic={magnetic ? "true" : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Arrow icon (consistent across site) ---------- */
function Arrow({ size = 14 }) {
  return (
    <svg className="btn-icon" width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square"/>
    </svg>
  );
}

/* ---------- Section eyebrow with numbering ---------- */
function Eyebrow({ num, children, light = false, noRule = false }) {
  return (
    <span className={`eyebrow ${light ? "is-light" : ""} ${noRule ? "no-rule" : ""}`}>
      {num && <span style={{ color: "var(--color-amber)" }}>{num}</span>}
      <span>{children}</span>
    </span>
  );
}

/* ---------- WhyUs icons: simple geometric, no slop ---------- */
function WhyIcon({ kind }) {
  const stroke = "currentColor";
  switch (kind) {
    case "shield":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 1.5 19 4v6c0 5-3.5 8.5-8 10.5C6.5 18.5 3 15 3 10V4l8-2.5Z" stroke={stroke} strokeWidth="1.3"/>
        </svg>
      );
    case "tag":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2H3v8l9 9 8-8-9-9Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="miter"/>
          <circle cx="7" cy="6" r="1.2" stroke={stroke} strokeWidth="1.3"/>
        </svg>
      );
    case "clock":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="9" stroke={stroke} strokeWidth="1.3"/>
          <path d="M11 5v6l4 2.5" stroke={stroke} strokeWidth="1.3" strokeLinecap="square"/>
        </svg>
      );
    case "team":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="8" cy="8" r="3" stroke={stroke} strokeWidth="1.3"/>
          <circle cx="16" cy="9" r="2.4" stroke={stroke} strokeWidth="1.3"/>
          <path d="M2 19c.5-3 3-5 6-5s5.5 2 6 5" stroke={stroke} strokeWidth="1.3"/>
          <path d="M14 19c.4-2 2-3.5 4-3.5s3 1 3.5 2.5" stroke={stroke} strokeWidth="1.3"/>
        </svg>
      );
    case "diamond":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 1l9 7-9 13L2 8l9-7Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="miter"/>
          <path d="M2 8h18M11 1v20" stroke={stroke} strokeWidth="1.3"/>
        </svg>
      );
    case "map":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 21s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12Z" stroke={stroke} strokeWidth="1.3"/>
          <circle cx="11" cy="9" r="2.4" stroke={stroke} strokeWidth="1.3"/>
        </svg>
      );
    default:
      return null;
  }
}

/* ---------- Contact icons ---------- */
function ContactIcon({ kind }) {
  const stroke = "currentColor";
  switch (kind) {
    case "pin":
      return (
        <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
          <path d="M11 21s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12Z" stroke={stroke} strokeWidth="1.6"/>
          <circle cx="11" cy="9" r="2.4" stroke={stroke} strokeWidth="1.6"/>
        </svg>
      );
    case "phone":
      return (
        <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
          <path d="M3 4a2 2 0 0 1 2-2h2l2 5-2.5 2c1.5 3 3.5 5 6.5 6.5l2-2.5 5 2v2a2 2 0 0 1-2 2A17 17 0 0 1 3 4Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="miter"/>
        </svg>
      );
    case "mail":
      return (
        <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
          <rect x="2" y="4" width="18" height="14" stroke={stroke} strokeWidth="1.6"/>
          <path d="M2 5l9 7 9-7" stroke={stroke} strokeWidth="1.6"/>
        </svg>
      );
    case "hours":
      return (
        <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="9" stroke={stroke} strokeWidth="1.6"/>
          <path d="M11 5v6l4 2.5" stroke={stroke} strokeWidth="1.6"/>
        </svg>
      );
    default:
      return null;
  }
}

/* ---------- Export to window so other Babel scripts can use ---------- */
Object.assign(window, {
  useReveal, useCounter, useScrollY, useViewport,
  Logo, MagneticButton, Arrow, Eyebrow, WhyIcon, ContactIcon,
});
