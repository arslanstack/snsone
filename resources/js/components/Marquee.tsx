const MARQUEE_ITEMS = [
  'Est. 2018',
  'UK Registered',
  'Fully Insured',
  '250+ Projects',
  'Nationwide Coverage',
  'Trusted by Homeowners & Developers',
];

export default function Marquee() {
  // Duplicate for seamless loop
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <section className="marquee" aria-label="Trust indicators">
      <div className="marquee-track" aria-hidden="true">
        {items.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
