import { useEffect, useRef } from 'react';
import MagneticButton from '@/lib/MagneticButton';
import Arrow from '@/lib/Arrow';
import Eyebrow from '@/lib/Eyebrow';
import { useScrollY } from '@/lib/hooks';

export default function Hero() {
  const y = useScrollY();
  const mediaRef = useRef<HTMLDivElement>(null);

  // Simple parallax on the media layer
  useEffect(() => {
    if (!mediaRef.current) return;
    mediaRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.05)`;
  }, [y]);

  return (
    <section id="top" className="hero">
      <div className="hero-media" ref={mediaRef}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/aerial-shot-concrete-roof-pouring.jpg"
          src="https://res.cloudinary.com/dyzborghj/video/upload/q_auto/f_auto/v1779625194/drone-shot-hero_mrjrkp.mp4"
        />
      </div>

      <div className="hero-side-text">S&amp;S BUILDERS · MORDEN, ENGLAND</div>

      <div className="container hero-content">
        <div className="hero-top">
          <div className="marker">
            <span className="dot"></span>
            <span>Now building · 12 active sites · UK-wide</span>
          </div>
        </div>

        <div className="hero-headline">
          <Eyebrow num="01" light>
            Construction · Trading · Supply
          </Eyebrow>
          <h1>
            Building the future,
            <br />
            one project <em>at a time.</em>
          </h1>
          <p className="subline">
            Expert construction and trading services across the United Kingdom —
            from private residential builds in Greater London to full commercial
            fit-outs nationwide.
          </p>
          <div className="hero-actions">
            <MagneticButton as="a" href="#contact" className="btn btn-primary">
              Start your project <Arrow />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#work"
              className="btn btn-ghost is-light"
              magnetic={false}
            >
              View our work
            </MagneticButton>
          </div>

          <div className="hero-foot">
            <div className="stat">
              Projects delivered
              <strong>250+</strong>
            </div>
            <div className="stat">
              Coverage
              <strong>England · Wales · Scotland</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="line"></span>
      </div>
    </section>
  );
}
