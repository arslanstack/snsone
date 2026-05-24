import Eyebrow from '@/lib/Eyebrow';
import { useReveal, useCounter } from '@/lib/hooks';

interface StatCounterProps {
  value: number;
  suffix: string;
  label: string;
}

function StatCounter({ value, suffix, label }: StatCounterProps) {
  const [n, ref] = useCounter(value, 1600);
  return (
    <div className="stat-card" ref={ref}>
      <div className="val">
        {n}
        <span className="unit">{suffix}</span>
      </div>
      <div className="label">{label}</div>
    </div>
  );
}

export default function About() {
  const headRef = useReveal();
  const photoRef = useReveal();

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div
            className="about-photo media-frame reveal"
            ref={photoRef}
          >
            <img
              src="https://res.cloudinary.com/dyzborghj/image/upload/q_auto/f_auto/v1779625427/mitchell-luo-TtX79Vkm8gs-unsplash_qf7prg.jpg"
              alt="S&S Builders crew on site"
            />
            <span className="meta">On site — Greater London · 2025</span>
          </div>

          <div className="about-copy reveal" ref={headRef}>
            <Eyebrow num="02">About S&amp;S Builders</Eyebrow>
            <h2 className="h-1">
              A modern construction firm built on craft, clarity and commitment.
            </h2>
            <p>
              Founded in 2018 and based in Morden, England, S&amp;S Builders
              Trading Ltd delivers residential and commercial construction,
              full-scope renovations, and a trading arm that supplies materials
              to projects across the UK.
            </p>
            <p>
              We work with private homeowners, property developers and commercial
              clients who want a partner that turns up, communicates clearly, and
              finishes what it starts — on programme and on budget.
            </p>
            <div className="stats">
              <StatCounter value={250} suffix="+" label="Projects delivered" />
              <StatCounter value={6} suffix="+" label="Years in operation" />
              <StatCounter value={100} suffix="%" label="Client satisfaction" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
