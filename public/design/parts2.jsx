/* =========================================================
   S&S Builders — Sections 5–7: Services, Projects, Why Us
   ========================================================= */

const SERVICES = [
  {
    num: "01",
    name: "New Builds",
    blurb: "Ground-up residential and commercial construction — from single-family homes to multi-unit developments. We manage every phase, from groundwork to handover.",
    img: "assets/photos/big-site.jpg",
    meta: [
      { k: "Scale", v: "1–80 units" },
      { k: "Lead time", v: "12–36 months" },
    ],
  },
  {
    num: "02",
    name: "Renovations & Extensions",
    blurb: "Loft conversions, full-house refurbishments, side and rear extensions across Greater London and the South East — finished to architect-spec.",
    img: "assets/photos/three-workers.jpg",
    meta: [
      { k: "Scale", v: "Single-room → full house" },
      { k: "Lead time", v: "4–18 weeks" },
    ],
  },
  {
    num: "03",
    name: "Commercial Construction",
    blurb: "Office buildings, retail units and mixed-use schemes built to commercial standards with full programme management and dedicated site supervision.",
    img: "assets/photos/workers-crane.jpg",
    meta: [
      { k: "Scale", v: "Up to £25M GDV" },
      { k: "Sectors", v: "Office · Retail · MUD" },
    ],
  },
  {
    num: "04",
    name: "Interior Fit-Out",
    blurb: "Premium fit-out for offices, retail and hospitality. Joinery, MEP coordination, finishes and FF&E — delivered out-of-hours when needed.",
    img: "assets/photos/team-working.jpg",
    meta: [
      { k: "Scale", v: "500 – 30,000 sqft" },
      { k: "Lead time", v: "6–20 weeks" },
    ],
  },
  {
    num: "05",
    name: "Trading & Material Supply",
    blurb: "Direct-import trading arm supplying contractors and developers with bulk materials, steel, aggregates and finishes — sourced reliably, delivered on schedule.",
    img: "assets/photos/workers-roof-aerial.jpg",
    meta: [
      { k: "Coverage", v: "UK-wide delivery" },
      { k: "Account types", v: "Trade & developer" },
    ],
  },
];

/* ---------------- Services (horizontal scroll-jack on desktop) ---------------- */
function Services() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const { isDesktop } = useViewport();

  useEffect(() => {
    if (!isDesktop) return;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    // Total horizontal travel = full track width − one viewport
    const totalPanels = SERVICES.length;
    // Make the wrapper tall enough to scroll the horizontal length
    wrap.style.height = `${totalPanels * 100}vh`;

    let raf;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = wrap.getBoundingClientRect();
        const vh = window.innerHeight;
        // progress from 0..1 as the wrapper passes through the viewport
        const total = wrap.offsetHeight - vh;
        const scrolled = Math.min(Math.max(-rect.top, 0), total);
        const p = total > 0 ? scrolled / total : 0;
        const tx = -(p * (totalPanels - 1) * window.innerWidth);
        track.style.transform = `translate3d(${tx}px, 0, 0)`;
        setProgress(p);
        setActiveIdx(Math.min(totalPanels - 1, Math.round(p * (totalPanels - 1))));
        raf = null;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      wrap.style.height = "";
      track.style.transform = "";
    };
  }, [isDesktop]);

  return (
    <section id="services" className="services" data-screen-label="04 Services">
      <div className="container services-head reveal" ref={useReveal()}>
        <div>
          <Eyebrow num="03" light>What we do</Eyebrow>
          <h2 className="h-1" style={{ color: "var(--color-paper)", marginTop: 16 }}>
            Five capabilities. <br/>One delivery standard.
          </h2>
        </div>
        <p className="lede" style={{ color: "rgba(247,246,242,0.7)", maxWidth: 360 }}>
          A vertically-integrated builder — we cover construction, fit-out, and the trading
          desk that supplies the materials. Scroll horizontally to explore.
        </p>
      </div>

      <div className="services-track-wrap" ref={wrapRef}>
        <div className="services-track" ref={trackRef}>
          {SERVICES.map((s, i) => (
            <article className="service-panel" key={s.num}>
              <div className="panel-media">
                <img src={s.img} alt={s.name} />
              </div>
              <div className="panel-body">
                <div>
                  <span className="panel-num">SERVICE / {s.num}</span>
                  <h3>{s.name}</h3>
                  <p>{s.blurb}</p>
                </div>
                <div>
                  <div className="panel-meta">
                    {s.meta.map((m) => (
                      <div key={m.k}>
                        {m.k}
                        <strong>{m.v}</strong>
                      </div>
                    ))}
                  </div>
                  <a href="#contact" className="btn btn-primary panel-cta">
                    Enquire about this service <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {isDesktop && (
          <div className="container services-progress">
            <div className="services-progress-inner">
              <span>{String(activeIdx + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</span>
              <div className="bar" style={{ "--p": `${Math.round(progress * 100)}%` }}></div>
              <span>{SERVICES[activeIdx]?.name}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- Featured Projects (editorial) ---------------- */
const PROJECTS = [
  {
    num: "01",
    name: "Highview Mews",
    type: "Private Residential · New Build",
    location: "Wimbledon · SW19",
    year: "2024",
    units: "6 dwellings",
    value: "£4.8M",
    duration: "18 months",
    desc: "A terrace of six premium mews homes built to passive-house principles. Triple-glazed envelope, MVHR throughout, polished concrete floors and oak joinery.",
    img: "assets/photos/big-site.jpg",
  },
  {
    num: "02",
    name: "Marshall House Refit",
    type: "Commercial · Fit-Out",
    location: "Morden · SM4",
    year: "2025",
    units: "12,400 sqft",
    value: "£1.6M",
    duration: "14 weeks",
    desc: "Full Cat-B fit-out for a multi-tenanted office. Acoustic-graded glazing, custom joinery and a feature concrete-finish reception. Delivered seven days early.",
    img: "assets/photos/workers-crane.jpg",
  },
  {
    num: "03",
    name: "Croydon Concrete",
    type: "Commercial · Structure",
    location: "Croydon · CR0",
    year: "2025–2026",
    units: "8 floors",
    value: "£12.4M",
    duration: "Live · 60% complete",
    desc: "RC frame and core for an eight-storey mixed-use scheme. Crane-handled precast cladding, post-tensioned slabs, sequenced concrete pours through London winter.",
    img: "assets/photos/workers-roof-aerial.jpg",
  },
];

function Project({ p, idx }) {
  const [open, setOpen] = useState(false);
  const ref = useReveal();
  return (
    <article
      className={`project reveal ${open ? "is-open" : ""}`}
      ref={ref}
      data-screen-label={`Project ${p.num}`}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="project-frame">
        <img src={p.img} alt={p.name} />
      </div>
      <button
        className="project-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="icon" aria-hidden="true"></span>
        {open ? "Hide details" : "View details"}
      </button>
      <div className="project-overlay">
        <div className="meta">
          <div>
            <span className="num">PROJECT / {p.num}</span>
            <h3 className="name">{p.name}</h3>
          </div>
          <div className="tags">
            <span>{p.type}</span>
            <span>{p.location}</span>
            <span>{p.year}</span>
          </div>
        </div>
      </div>
      <div className="project-detail">
        <h4>{p.name}</h4>
        <dl>
          <div><dt>Type</dt><dd>{p.type}</dd></div>
          <div><dt>Location</dt><dd>{p.location}</dd></div>
          <div><dt>Scale</dt><dd>{p.units}</dd></div>
          <div><dt>Value</dt><dd>{p.value}</dd></div>
          <div><dt>Duration</dt><dd>{p.duration}</dd></div>
          <div><dt>Year</dt><dd>{p.year}</dd></div>
        </dl>
        <p className="desc">{p.desc}</p>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="work" className="section" data-screen-label="05 Featured Projects">
      <div className="container">
        <div className="projects-head reveal" ref={useReveal()}>
          <div>
            <Eyebrow num="04">Featured Work</Eyebrow>
            <h2 className="h-1" style={{ marginTop: 16 }}>
              Three projects.<br/>A long ledger.
            </h2>
          </div>
          <p className="lede">
            A small selection of recent builds. Each one delivered with the same delivery
            process — clear programme, fixed-price commercials, and weekly client reports.
          </p>
        </div>
        {PROJECTS.map((p, i) => (
          <Project p={p} idx={i} key={p.num} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- Why Us ---------------- */
const WHY = [
  { num: "01", icon: "shield",  title: "Fully insured & compliant", body: "£10M public liability cover, CHAS-accredited, all sites managed under CDM 2015 with appointed Principal Contractor." },
  { num: "02", icon: "tag",     title: "Transparent pricing",       body: "Itemised fixed-price quotes with no hidden variations. You see the build-up before you sign — and we honour it." },
  { num: "03", icon: "clock",   title: "On-time delivery",          body: "Programme-led delivery with weekly reporting. 94% of projects in the past three years handed over on or before contract date." },
  { num: "04", icon: "team",    title: "Experienced team",          body: "In-house site managers, trades and a directly-employed project management office — not a sub-contracted brokerage." },
  { num: "05", icon: "diamond", title: "Quality materials",         body: "Vertically integrated through our trading arm — we know what we install because we source it ourselves." },
  { num: "06", icon: "map",     title: "UK-wide coverage",          body: "Headquartered in Morden with active sites across England, Wales and Scotland. Mobile teams, regional partners." },
];

function WhyUs() {
  return (
    <section className="section-tight" style={{ background: "var(--color-paper)" }} data-screen-label="06 Why Choose Us">
      <div className="container">
        <div className="reveal" ref={useReveal()} style={{ maxWidth: 700, marginBottom: 56 }}>
          <Eyebrow num="05">Why work with us</Eyebrow>
          <h2 className="h-1" style={{ marginTop: 16 }}>
            Six reasons clients keep coming back.
          </h2>
        </div>
        <div className="why-grid">
          {WHY.map((w, i) => {
            const r = useReveal();
            return (
              <div className="why-card reveal" ref={r} key={w.num} style={{ "--reveal-delay": `${i * 60}ms` }}>
                <span className="why-num">{w.num} / 06</span>
                <div className="why-icon"><WhyIcon kind={w.icon} /></div>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Services, Projects, WhyUs });
