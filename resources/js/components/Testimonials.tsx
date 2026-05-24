import { useEffect, useRef } from 'react';
import Eyebrow from '@/lib/Eyebrow';
import { useReveal } from '@/lib/hooks';

interface TestimonialItem {
  quote: string;
  who: string;
  where: string;
  stars: number;
  initials: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "S&S handled our two-storey rear extension start-to-finish. The build quality is the best we've seen on our street — and the site was always spotless.",
    who: 'Hannah & David Whitford',
    where: 'Wandsworth, London',
    stars: 5,
    initials: 'HW',
  },
  {
    quote:
      "We've used four contractors over the past decade. S&S is the first one we'd hire again without going to tender. Fixed price, fixed programme, fixed problems.",
    who: 'Olu Adeyemi',
    where: 'Director, Adeyemi Property',
    stars: 5,
    initials: 'OA',
  },
  {
    quote:
      "From the trading desk to the site team, everything joined up. Steel was on site when we needed it; the build never stopped. That's rare.",
    who: 'Rebecca Chen',
    where: 'Project Lead, Northgate Developments',
    stars: 5,
    initials: 'RC',
  },
];

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0l2.4 5 5.6.8-4 3.9 1 5.6L8 12.6 2.9 15.3l1-5.6L0 5.8 5.6 5z" />
  </svg>
);

export default function Testimonials() {
  const headRef = useReveal();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Four copies for a deep loop — supports wide screens + long backward drags
  const items = [
    ...TESTIMONIALS,
    ...TESTIMONIALS,
    ...TESTIMONIALS,
    ...TESTIMONIALS,
  ];

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const SPEED = 0.55;       // px per rAF at 60 fps
    const DRAG_THRESHOLD = 5; // px before we treat movement as a drag

    let offset = 0;
    let singleSetWidth = 0; // width of ONE set of cards (track / 4)
    let rafId: number;
    let hovered = false;
    let dragging = false;
    let didDrag = false;
    let pointerStartX = 0;
    let offsetAtDragStart = 0;

    const measure = () => {
      singleSetWidth = track.scrollWidth / 4;
    };
    measure();
    // Re-measure after fonts / layout settle
    const t = window.setTimeout(measure, 250);

    /** Keep offset in the range (-singleSetWidth, 0] for seamless looping */
    const normalise = (v: number) => {
      if (singleSetWidth === 0) return v;
      v = v % singleSetWidth;
      if (v > 0) v -= singleSetWidth;
      return v;
    };

    const tick = () => {
      if (!dragging && !hovered) {
        offset = normalise(offset - SPEED);
      }
      track.style.transform = `translateX(${offset}px)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    /* ---- hover: pause auto-scroll on desktop ---- */
    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; dragging = false; };
    viewport.addEventListener('mouseenter', onEnter);
    viewport.addEventListener('mouseleave', onLeave);

    /* ---- pointer drag (mouse + touch via Pointer Events API) ---- */
    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      didDrag = false;
      pointerStartX = e.clientX;
      offsetAtDragStart = offset;
      viewport.setPointerCapture(e.pointerId);
      viewport.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const delta = e.clientX - pointerStartX;
      if (Math.abs(delta) > DRAG_THRESHOLD) {
        didDrag = true;
        offset = normalise(offsetAtDragStart + delta);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      viewport.style.cursor = '';
      // Suppress the synthetic click when the user actually dragged
      if (didDrag) e.preventDefault();
    };

    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', onPointerUp);
    viewport.addEventListener('pointercancel', onPointerUp);

    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t);
      window.removeEventListener('resize', measure);
      viewport.removeEventListener('mouseenter', onEnter);
      viewport.removeEventListener('mouseleave', onLeave);
      viewport.removeEventListener('pointerdown', onPointerDown);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerup', onPointerUp);
      viewport.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <section className="section-tight testimonials">
      <div className="container testimonials-head">
        <div className="reveal" ref={headRef}>
          <Eyebrow num="06">Client Voices</Eyebrow>
          <h2 className="h-1" style={{ marginTop: 16 }}>
            Reviewed by the people who hired us.
          </h2>
        </div>
        <div className="testimonials-rating">
          <div className="t-stars" aria-hidden="true">★★★★★</div>
          <div className="t-score">5.0</div>
          <p className="t-caption">
            Average across 250+ delivered projects · All five-star
          </p>
        </div>
      </div>

      <div className="testimonial-viewport" ref={viewportRef}>
        <div className="testimonial-track" ref={trackRef}>
          {items.map((t, i) => (
            <article className="tcard" key={i}>
              <div className="stars" aria-label={`${t.stars} out of 5 stars`}>
                {Array.from({ length: t.stars }).map((_, j) => (
                  <StarIcon key={j} />
                ))}
              </div>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <div className="tfoot">
                <div className="avatar" aria-hidden="true">
                  {t.initials}
                </div>
                <div>
                  <div className="who">{t.who}</div>
                  <div className="where">{t.where}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
