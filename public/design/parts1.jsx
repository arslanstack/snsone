/* =========================================================
   S&S Builders — Sections 1–4: Nav, Hero, Marquee, About
   ========================================================= */

const NAV_LINKS = [
  { num: "01", label: "Work",     href: "#work" },
  { num: "02", label: "Services", href: "#services" },
  { num: "03", label: "About",    href: "#about" },
  { num: "04", label: "Contact",  href: "#contact" },
];

/* ---------------- Nav ---------------- */
function Nav({ onOpenMenu, menuOpen }) {
  const y = useScrollY();
  const scrolled = y > 60;
  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`} data-screen-label="Nav">
      <div className="container nav-inner">
        <Logo inverse={!scrolled} />
        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="nav-cta">
          <a href="#contact" className="btn btn-primary">
            Start a Project <Arrow />
          </a>
          <button
            className={`nav-burger ${menuOpen ? "is-open" : ""}`}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={onOpenMenu}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------- Mobile menu overlay ---------------- */
function MenuOverlay({ open, onClose }) {
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);
  return (
    <div className={`menu-overlay ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <nav>
        {NAV_LINKS.map((l) => (
          <a key={l.label} href={l.href} onClick={onClose}>
            <span>{l.label}</span>
            <span className="num">{l.num}</span>
          </a>
        ))}
        <a href="#contact" onClick={onClose} style={{ color: "var(--color-amber)" }}>
          <span>Start a project</span>
          <span className="num">→</span>
        </a>
      </nav>
      <div className="menu-foot">
        <span>Marshall House, Morden SM4 6RW</span>
        <span className="mono">+44 (0)20 0000 0000</span>
      </div>
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const y = useScrollY();
  const mediaRef = useRef(null);
  const { isMobile, isTablet } = useViewport();
  // simple parallax
  useEffect(() => {
    if (!mediaRef.current) return;
    mediaRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.05)`;
  }, [y]);

  return (
    <section id="top" className="hero" data-screen-label="01 Hero">
      <div className="hero-media" ref={mediaRef}>
        {/* Video on desktop; static poster on tablet/mobile */}
        {!isMobile && !isTablet ? (
          // Video element with poster fallback - the brief said a video was uploaded;
          // since we only have stills, the poster IS the still and the video stays as a placeholder
          <img src="assets/photos/concrete-pour-aerial.jpg" alt="" />
        ) : (
          <img src="assets/photos/concrete-pour-aerial.jpg" alt="" />
        )}
      </div>

      <div className="hero-side-text">S&amp;S BUILDERS · MORDEN, ENGLAND</div>

      <div className="container hero-content">
        <div className="hero-top">
          <div className="marker">
            <span className="dot"></span>
            <span>Now building · 12 active sites · UK-wide</span>
          </div>
          <div>2026 — 08 YEARS IN OPERATION</div>
        </div>

        <div className="hero-headline">
          <Eyebrow num="01" light>Construction · Trading · Supply</Eyebrow>
          <h1>
            Building the future,<br/>
            one project <em>at a time.</em>
          </h1>
          <p className="subline">
            Expert construction and trading services across the United Kingdom — from private residential builds
            in Greater London to full commercial fit-outs nationwide.
          </p>
          <div className="hero-actions">
            <MagneticButton as="a" href="#contact" className="btn btn-primary">
              Start your project <Arrow />
            </MagneticButton>
            <MagneticButton as="a" href="#work" className="btn btn-ghost is-light" magnetic={false}>
              View our work
            </MagneticButton>
          </div>

          <div className="hero-foot">
            <div className="stat">
              Projects delivered
              <strong>250+</strong>
            </div>
            <div className="stat">
              UK Companies House
              <strong>11236029</strong>
            </div>
            <div className="stat">
              Coverage
              <strong>England · Wales · Scotland</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <span className="line"></span>
      </div>
    </section>
  );
}

/* ---------------- Marquee / Trust bar ---------------- */
const MARQUEE_ITEMS = [
  "Est. 2018",
  "UK Registered",
  "Fully Insured",
  "250+ Projects",
  "Nationwide Coverage",
  "Trusted by Homeowners & Developers",
];
function Marquee() {
  // duplicate for seamless loop
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <section className="marquee" data-screen-label="02 Marquee" aria-label="Trust indicators">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span className="marquee-item" key={i}>{item}</span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function StatCounter({ value, suffix, label }) {
  const [n, ref] = useCounter(value, 1600);
  return (
    <div className="stat-card" ref={ref}>
      <div className="val">{n}<span className="unit">{suffix}</span></div>
      <div className="label">{label}</div>
    </div>
  );
}
function About() {
  const headRef = useReveal();
  const photoRef = useReveal();
  return (
    <section id="about" className="section" data-screen-label="03 About">
      <div className="container">
        <div className="about-grid">
          <div className="about-photo media-frame clip-reveal reveal" ref={photoRef}>
            <img src="assets/photos/worker-bw.jpg" alt="S&S Builders craftsman finishing a wall on site"/>
            <span className="meta">Render — Site 027 · 2025</span>
          </div>
          <div className="about-copy reveal" ref={headRef}>
            <Eyebrow num="02">About S&amp;S Builders</Eyebrow>
            <h2 className="h-1">
              A modern construction firm built on craft, clarity and commitment.
            </h2>
            <p>
              Founded in 2018 and based in Morden, England, S&amp;S Builders Trading Ltd delivers residential
              and commercial construction, full-scope renovations, and a trading arm that supplies materials
              to projects across the UK.
            </p>
            <p>
              We work with private homeowners, property developers and commercial clients who want a partner
              that turns up, communicates clearly, and finishes what it starts — on programme and on budget.
            </p>
            <div className="stats">
              <StatCounter value={250} suffix="+" label="Projects delivered" />
              <StatCounter value={6}   suffix="+" label="Years in operation" />
              <StatCounter value={100} suffix="%" label="Client satisfaction" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Nav, MenuOverlay, Hero, Marquee, About });
