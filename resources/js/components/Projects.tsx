import { useState } from 'react';
import Eyebrow from '@/lib/Eyebrow';
import { useReveal } from '@/lib/hooks';

interface ProjectItem {
  num: string;
  name: string;
  type: string;
  location: string;
  year: string;
  units: string;
  value: string;
  duration: string;
  desc: string;
  img: string;
}

const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    name: 'Highview Mews',
    type: 'Private Residential · New Build',
    location: 'Wimbledon · SW19',
    year: '2024',
    units: '6 dwellings',
    value: '£4.8M',
    duration: '18 months',
    desc: 'A terrace of six premium mews homes built to passive-house principles. Triple-glazed envelope, MVHR throughout, polished concrete floors and oak joinery.',
    img: '/assets/far-off-shot-of-big-site.jpg',
  },
  {
    num: '02',
    name: 'Marshall House Refit',
    type: 'Commercial · Fit-Out',
    location: 'Morden · SM4',
    year: '2025',
    units: '12,400 sqft',
    value: '£1.6M',
    duration: '14 weeks',
    desc: 'Full Cat-B fit-out for a multi-tenanted office. Acoustic-graded glazing, custom joinery and a feature concrete-finish reception. Delivered seven days early.',
    img: '/assets/workers-around-crane.jpg',
  },
  {
    num: '03',
    name: 'Croydon Concrete',
    type: 'Commercial · Structure',
    location: 'Croydon · CR0',
    year: '2025–2026',
    units: '8 floors',
    value: '£12.4M',
    duration: 'Live · 60% complete',
    desc: 'RC frame and core for an eight-storey mixed-use scheme. Crane-handled precast cladding, post-tensioned slabs, sequenced concrete pours through London winter.',
    img: '/assets/workers-on-roof -aerial-shot.jpg',
  },
];

interface ProjectCardProps {
  p: ProjectItem;
}

function ProjectCard({ p }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const ref = useReveal();

  return (
    <article
      className={`project reveal${open ? ' is-open' : ''}`}
      ref={ref}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="project-frame">
        <img src={p.img} alt={p.name} />

        <button
          className="project-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <span className="icon" aria-hidden="true"></span>
          {open ? 'Hide details' : 'View details'}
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
      </div>

      <div className="project-detail">
        <div className="project-detail-inner">
          <h4>{p.name}</h4>
          <dl>
            <div>
              <dt>Type</dt>
              <dd>{p.type}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{p.location}</dd>
            </div>
            <div>
              <dt>Scale</dt>
              <dd>{p.units}</dd>
            </div>
            <div>
              <dt>Value</dt>
              <dd>{p.value}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{p.duration}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{p.year}</dd>
            </div>
          </dl>
          <p className="desc">{p.desc}</p>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const headRef = useReveal();

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="projects-head reveal" ref={headRef}>
          <div>
            <Eyebrow num="04">Featured Work</Eyebrow>
            <h2 className="h-1" style={{ marginTop: 16 }}>
              Three projects.
              <br />A long ledger.
            </h2>
          </div>
          <p className="lede">
            A small selection of recent builds. Each one delivered with the same
            delivery process — clear programme, fixed-price commercials, and
            weekly client reports.
          </p>
        </div>

        {PROJECTS.map((p) => (
          <ProjectCard p={p} key={p.num} />
        ))}
      </div>
    </section>
  );
}
