import MagneticButton from '@/lib/MagneticButton';
import Arrow from '@/lib/Arrow';
import Eyebrow from '@/lib/Eyebrow';
import { useReveal } from '@/lib/hooks';

export default function CTABanner() {
  const leftRef = useReveal();
  const rightRef = useReveal();

  return (
    <section className="cta">
      <div className="bg-line" aria-hidden="true">
        BUILD WITH US
      </div>
      <div className="container cta-grid">
        <div className="reveal" ref={leftRef}>
          <Eyebrow num="07" light>
            Let&apos;s begin
          </Eyebrow>
          <h2>
            Ready to start&nbsp;
            <br />
            <span className="amber">your project?</span>
          </h2>
        </div>

        <div className="cta-side reveal" ref={rightRef}>
          <p>
            Tell us about the site, the scope, the deadline. We&apos;ll come
            back within 48 hours with a structured response and a programme
            outline.
          </p>
          <MagneticButton as="a" href="#contact" className="btn btn-primary">
            Request a quote <Arrow />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
