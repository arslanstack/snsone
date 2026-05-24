import Eyebrow from '@/lib/Eyebrow';
import { WhyIcon } from '@/lib/Icons';
import type { WhyIconKind } from '@/lib/Icons';
import { useReveal } from '@/lib/hooks';

interface WhyItem {
  num: string;
  icon: WhyIconKind;
  title: string;
  body: string;
}

const WHY: WhyItem[] = [
  {
    num: '01',
    icon: 'shield',
    title: 'Fully insured & compliant',
    body: '£10M public liability cover, CHAS-accredited, all sites managed under CDM 2015 with appointed Principal Contractor.',
  },
  {
    num: '02',
    icon: 'tag',
    title: 'Transparent pricing',
    body: 'Itemised fixed-price quotes with no hidden variations. You see the build-up before you sign — and we honour it.',
  },
  {
    num: '03',
    icon: 'clock',
    title: 'On-time delivery',
    body: 'Programme-led delivery with weekly reporting. 94% of projects in the past three years handed over on or before contract date.',
  },
  {
    num: '04',
    icon: 'team',
    title: 'Experienced team',
    body: 'In-house site managers, trades and a directly-employed project management office — not a sub-contracted brokerage.',
  },
  {
    num: '05',
    icon: 'diamond',
    title: 'Quality materials',
    body: 'Vertically integrated through our trading arm — we know what we install because we source it ourselves.',
  },
  {
    num: '06',
    icon: 'map',
    title: 'UK-wide coverage',
    body: 'Headquartered in Morden with active sites across England, Wales and Scotland. Mobile teams, regional partners.',
  },
];

interface WhyCardProps {
  w: WhyItem;
  delay: number;
}

// Separate component so useReveal is called at the top level (not inside a map)
function WhyCard({ w, delay }: WhyCardProps) {
  const ref = useReveal();
  return (
    <div
      className="why-card reveal"
      ref={ref}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      <span className="why-num">{w.num} / 06</span>
      <div className="why-icon">
        <WhyIcon kind={w.icon} />
      </div>
      <h3>{w.title}</h3>
      <p>{w.body}</p>
    </div>
  );
}

export default function WhyUs() {
  const headRef = useReveal();

  return (
    <section
      className="section-tight"
      style={{ background: 'var(--color-paper)' }}
    >
      <div className="container">
        <div
          className="reveal"
          ref={headRef}
          style={{ maxWidth: 700, marginBottom: 56 }}
        >
          <Eyebrow num="05">Why work with us</Eyebrow>
          <h2 className="h-1" style={{ marginTop: 16 }}>
            Six reasons clients keep coming back.
          </h2>
        </div>

        <div className="why-grid">
          {WHY.map((w, i) => (
            <WhyCard key={w.num} w={w} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
