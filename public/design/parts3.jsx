/* =========================================================
   S&S Builders — Sections 8–10: Testimonials, CTA, Contact, Footer
   ========================================================= */

const TESTIMONIALS = [
  {
    quote: "S&S handled our two-storey rear extension start-to-finish. The build quality is the best we've seen on our street — and the site was always spotless.",
    who: "Hannah & David Whitford",
    where: "Wandsworth, London",
    stars: 5,
    initials: "HW",
  },
  {
    quote: "We've used four contractors over the past decade. S&S is the first one we'd hire again without going to tender. Fixed price, fixed programme, fixed problems.",
    who: "Olu Adeyemi",
    where: "Director, Adeyemi Property",
    stars: 5,
    initials: "OA",
  },
  {
    quote: "From the trading desk to the site team, everything joined up. Steel was on site when we needed it; the build never stopped. That's rare.",
    who: "Rebecca Chen",
    where: "Project Lead, Northgate Developments",
    stars: 5,
    initials: "RC",
  },
];

/* ---------------- Testimonials ---------------- */
function Testimonials() {
  // duplicate for seamless loop
  const items = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="section-tight testimonials" data-screen-label="07 Testimonials">
      <div className="container">
        <div className="reveal" ref={useReveal()} style={{ maxWidth: 700 }}>
          <Eyebrow num="06">Client Voices</Eyebrow>
          <h2 className="h-1" style={{ marginTop: 16 }}>
            Reviewed by the people who hired us.
          </h2>
        </div>
      </div>
      <div className="testimonial-viewport">
        <div className="testimonial-track">
          {items.map((t, i) => (
            <article className="tcard" key={i}>
              <div className="stars" aria-label={`${t.stars} out of 5 stars`}>
                {Array.from({ length: t.stars }).map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0l2.4 5 5.6.8-4 3.9 1 5.6L8 12.6 2.9 15.3l1-5.6L0 5.8 5.6 5z"/></svg>
                ))}
              </div>
              <blockquote>"{t.quote}"</blockquote>
              <div className="tfoot">
                <div className="avatar" aria-hidden="true">{t.initials}</div>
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

/* ---------------- CTA Banner ---------------- */
function CTABanner() {
  return (
    <section className="cta" data-screen-label="08 CTA">
      <div className="bg-line" aria-hidden="true">BUILD WITH US</div>
      <div className="container cta-grid">
        <div className="reveal" ref={useReveal()}>
          <Eyebrow num="07" light>Let's begin</Eyebrow>
          <h2>
            Ready to start <br/>
            <span className="amber">your project?</span>
          </h2>
        </div>
        <div className="cta-side reveal" ref={useReveal()}>
          <p>
            Tell us about the site, the scope, the deadline. We'll come back within 48 hours
            with a structured response and a programme outline.
          </p>
          <MagneticButton as="a" href="#contact" className="btn btn-primary">
            Request a quote <Arrow />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!v.name.trim()) next.name = "Please tell us your name";
    if (!v.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) next.email = "Enter a valid email";
    if (!v.message.trim()) next.message = "Tell us a little about the project";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span className="check">✓</span>
        Thank you, {v.name.split(" ")[0]}. We've received your message and will be back within 48 hours.
      </div>
    );
  }
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="row">
        <div className={`field ${errors.name ? "invalid" : ""}`}>
          <label htmlFor="f-name">Name</label>
          <input id="f-name" type="text" autoComplete="name" value={v.name} onChange={set("name")} placeholder="Full name" />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className={`field ${errors.email ? "invalid" : ""}`}>
          <label htmlFor="f-email">Email</label>
          <input id="f-email" type="email" autoComplete="email" value={v.email} onChange={set("email")} placeholder="you@company.co.uk" />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-phone">Phone (optional)</label>
        <input id="f-phone" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} placeholder="+44" />
      </div>
      <div className={`field ${errors.message ? "invalid" : ""}`}>
        <label htmlFor="f-message">Project brief</label>
        <textarea id="f-message" rows={4} value={v.message} onChange={set("message")} placeholder="Type of project, location, timeline, budget — anything that helps us prepare." />
        {errors.message && <span className="error">{errors.message}</span>}
      </div>
      <div className="contact-submit">
        <p className="legal">By submitting, you agree to our privacy policy. We respond within 48 hours, Mon–Fri.</p>
        <MagneticButton type="submit" className="btn btn-primary">
          Send enquiry <Arrow />
        </MagneticButton>
      </div>
    </form>
  );
}

function Contact() {
  return (
    <section id="contact" className="section" data-screen-label="09 Contact">
      <div className="container">
        <div className="reveal" ref={useReveal()} style={{ marginBottom: 64, maxWidth: 700 }}>
          <Eyebrow num="08">Start a project</Eyebrow>
          <h2 className="h-1" style={{ marginTop: 16 }}>
            Tell us what you're building.
          </h2>
        </div>
        <div className="contact-grid">
          <div className="reveal" ref={useReveal()}>
            <ContactForm />
          </div>
          <div className="contact-info reveal" ref={useReveal()}>
            <Eyebrow num="·">Or reach us directly</Eyebrow>
            <dl>
              <div className="item">
                <div className="icon-box"><ContactIcon kind="pin" /></div>
                <div className="item-content">
                  <dt>Registered office</dt>
                  <dd>Marshall House, Suite 21/25,<br/>124 Middleton Road, Morden,<br/>England, SM4 6RW</dd>
                </div>
              </div>
              <div className="item">
                <div className="icon-box"><ContactIcon kind="phone" /></div>
                <div className="item-content">
                  <dt>Phone</dt>
                  <dd>+44 (0)20 0000 0000</dd>
                </div>
              </div>
              <div className="item">
                <div className="icon-box"><ContactIcon kind="mail" /></div>
                <div className="item-content">
                  <dt>Email</dt>
                  <dd>hello@ssbuilders.co.uk</dd>
                </div>
              </div>
              <div className="item">
                <div className="icon-box"><ContactIcon kind="hours" /></div>
                <div className="item-content">
                  <dt>Office hours</dt>
                  <dd>Mon–Fri, 08:00 – 17:30</dd>
                </div>
              </div>
            </dl>
            <div className="map" aria-label="Map placeholder showing Morden, SM4 6RW">
              <div className="pin" aria-hidden="true"></div>
              <div className="label">Morden · SM4 6RW</div>
              <div className="placeholder">Google Maps embed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="footer" data-screen-label="10 Footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="wordmark">S&amp;S Builders <span className="amber">·</span></div>
            <p>UK-registered private limited construction and trading company.
              Residential builds, commercial construction, fit-out and trading supply — delivered nationwide.</p>
          </div>
          <div>
            <h5>Services</h5>
            <ul>
              <li><a href="#services">New Builds</a></li>
              <li><a href="#services">Renovations</a></li>
              <li><a href="#services">Commercial</a></li>
              <li><a href="#services">Fit-Out</a></li>
              <li><a href="#services">Trading Supply</a></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#work">Projects</a></li>
              <li><a href="#contact">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5>Visit / Call</h5>
            <ul>
              <li>Marshall House, SM4 6RW</li>
              <li>+44 (0)20 0000 0000</li>
              <li>hello@ssbuilders.co.uk</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 S&amp;S Builders Trading Ltd · All rights reserved</div>
          <div className="reg">Companies House <span className="num">11236029</span></div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Testimonials, CTABanner, Contact, Footer });
