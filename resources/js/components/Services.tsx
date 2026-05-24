import { useState, useEffect, useRef } from 'react';
import Eyebrow from '@/lib/Eyebrow';
import Arrow from '@/lib/Arrow';
import { useReveal, useViewport } from '@/lib/hooks';

interface ServiceMeta {
  k: string;
  v: string;
}

interface ServiceItem {
  num: string;
  name: string;
  blurb: string;
  img: string;
  meta: ServiceMeta[];
}

const SERVICES: ServiceItem[] = [
  {
    num: '01',
    name: 'New Builds',
    blurb:
      'Ground-up residential and commercial construction — from single-family homes to multi-unit developments. We manage every phase, from groundwork to handover.',
    img: '/assets/far-off-shot-of-big-site.jpg',
    meta: [
      { k: 'Scale', v: '1–80 units' },
      { k: 'Lead time', v: '12–36 months' },
    ],
  },
  {
    num: '02',
    name: 'Renovations & Extensions',
    blurb:
      'Loft conversions, full-house refurbishments, side and rear extensions across Greater London and the South East — finished to architect-spec.',
    img: 'https://res.cloudinary.com/dyzborghj/image/upload/q_auto/f_auto/v1779625673/renovation_wtvuie.jpg',
    meta: [
      { k: 'Scale', v: 'Single-room → full house' },
      { k: 'Lead time', v: '4–18 weeks' },
    ],
  },
  {
    num: '03',
    name: 'Commercial Construction',
    blurb:
      'Office buildings, retail units and mixed-use schemes built to commercial standards with full programme management and dedicated site supervision.',
    img: '/assets/workers-around-crane.jpg',
    meta: [
      { k: 'Scale', v: 'Up to £25M GDV' },
      { k: 'Sectors', v: 'Office · Retail · MUD' },
    ],
  },
  {
    num: '04',
    name: 'Interior Fit-Out',
    blurb:
      'Premium fit-out for offices, retail and hospitality. Joinery, MEP coordination, finishes and FF&E — delivered out-of-hours when needed.',
    img: '/assets/team-working.jpg',
    meta: [
      { k: 'Scale', v: '500 – 30,000 sqft' },
      { k: 'Lead time', v: '6–20 weeks' },
    ],
  },
  {
    num: '05',
    name: 'Trading & Material Supply',
    blurb:
      'Direct-import trading arm supplying contractors and developers with bulk materials, steel, aggregates and finishes — sourced reliably, delivered on schedule.',
    img: '/assets/workers-on-roof -aerial-shot.jpg',
    meta: [
      { k: 'Coverage', v: 'UK-wide delivery' },
      { k: 'Account types', v: 'Trade & developer' },
    ],
  },
];

export default function Services() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const headRef = useReveal();
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const { isDesktop } = useViewport();

  useEffect(() => {
    if (!isDesktop) return;
    const wrap = wrapRef.current;
    const track = panelsRef.current;
    if (!wrap || !track) return;

    const totalPanels = SERVICES.length;
    // Make the wrapper tall enough to scroll horizontally through all panels
    wrap.style.height = `${totalPanels * 100}vh`;

    let raf: number | null = null;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = wrap.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = wrap.offsetHeight - vh;
        const scrolled = Math.min(Math.max(-rect.top, 0), total);
        const p = total > 0 ? scrolled / total : 0;
        const tx = -(p * (totalPanels - 1) * window.innerWidth);
        track.style.transform = `translate3d(${tx}px, 0, 0)`;
        setProgress(p);
        setActiveIdx(
          Math.min(totalPanels - 1, Math.round(p * (totalPanels - 1))),
        );
        raf = null;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      wrap.style.height = '';
      track.style.transform = '';
    };
  }, [isDesktop]);

  return (
    <section id="services" className="services">
      <div className="container services-head reveal" ref={headRef}>
        <div>
          <Eyebrow num="03" light>
            What we do
          </Eyebrow>
          <h2 className="h-1" style={{ color: 'var(--color-paper)', marginTop: 16 }}>
            Five capabilities.
            <br />
            One delivery standard.
          </h2>
        </div>
        <p
          className="lede"
          style={{ color: 'rgba(247,246,242,0.7)', maxWidth: 360 }}
        >
          A vertically-integrated builder — we cover construction, fit-out, and
          the trading desk that supplies the materials.
          {isDesktop && ' Scroll horizontally to explore.'}
        </p>
      </div>

      <div className="services-track-wrap" ref={wrapRef}>
        <div className="services-track">
          <div className="services-panels" ref={panelsRef}>
            {SERVICES.map((s) => (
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
                <span>
                  {String(activeIdx + 1).padStart(2, '0')} /{' '}
                  {String(SERVICES.length).padStart(2, '0')}
                </span>
                <div
                  className="bar"
                  style={
                    { '--p': `${Math.round(progress * 100)}%` } as React.CSSProperties
                  }
                ></div>
                <span>{SERVICES[activeIdx]?.name}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
