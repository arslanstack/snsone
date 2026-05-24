import { useState } from 'react';
import MagneticButton from '@/lib/MagneticButton';
import Arrow from '@/lib/Arrow';
import Eyebrow from '@/lib/Eyebrow';
import { ContactIcon } from '@/lib/Icons';
import { useReveal } from '@/lib/hooks';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function ContactForm() {
  const [v, setV] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const set =
    (k: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (!v.name.trim()) next.name = 'Please tell us your name';
    if (!v.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email))
      next.email = 'Enter a valid email';
    if (!v.message.trim()) next.message = 'Tell us a little about the project';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span className="check">✓</span>
        Thank you, {v.name.split(' ')[0]}. We&apos;ve received your message and
        will be back within 48 hours.
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="row">
        <div className={`field${errors.name ? ' invalid' : ''}`}>
          <label htmlFor="f-name">Name</label>
          <input
            id="f-name"
            type="text"
            autoComplete="name"
            value={v.name}
            onChange={set('name')}
            placeholder="Full name"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className={`field${errors.email ? ' invalid' : ''}`}>
          <label htmlFor="f-email">Email</label>
          <input
            id="f-email"
            type="email"
            autoComplete="email"
            value={v.email}
            onChange={set('email')}
            placeholder="you@company.co.uk"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-phone">Phone (optional)</label>
        <input
          id="f-phone"
          type="tel"
          autoComplete="tel"
          value={v.phone}
          onChange={set('phone')}
          placeholder="+44"
        />
      </div>

      <div className={`field${errors.message ? ' invalid' : ''}`}>
        <label htmlFor="f-message">Project brief</label>
        <textarea
          id="f-message"
          rows={4}
          value={v.message}
          onChange={set('message')}
          placeholder="Type of project, location, timeline, budget — anything that helps us prepare."
        />
        {errors.message && <span className="error">{errors.message}</span>}
      </div>

      <div className="contact-submit">
        <p className="legal">
          By submitting, you agree to our privacy policy. We respond within 48
          hours, Mon–Fri.
        </p>
        <MagneticButton type="submit" className="btn btn-primary">
          Send enquiry <Arrow />
        </MagneticButton>
      </div>
    </form>
  );
}

export default function Contact() {
  const headRef = useReveal();
  const formRef = useReveal();
  const infoRef = useReveal();

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div
          className="reveal"
          ref={headRef}
          style={{ marginBottom: 64, maxWidth: 700 }}
        >
          <Eyebrow num="08">Start a project</Eyebrow>
          <h2 className="h-1" style={{ marginTop: 16 }}>
            Tell us what you&apos;re building.
          </h2>
        </div>

        <div className="contact-grid">
          <div className="reveal" ref={formRef}>
            <ContactForm />
          </div>

          <div className="contact-info reveal" ref={infoRef}>
            <Eyebrow num="·" noRule>
              Or reach us directly
            </Eyebrow>
            <dl>
              <div className="item">
                <div className="icon-box">
                  <ContactIcon kind="pin" />
                </div>
                <div className="item-content">
                  <dt>Registered office</dt>
                  <dd>
                    Marshall House, Suite 21/25,
                    <br />
                    124 Middleton Road, Morden,
                    <br />
                    England, SM4 6RW
                  </dd>
                </div>
              </div>
              <div className="item">
                <div className="icon-box">
                  <ContactIcon kind="phone" />
                </div>
                <div className="item-content">
                  <dt>Phone</dt>
                  <dd><a href="tel:+442000000000">+44 (0)20 0000 0000</a></dd>
                </div>
              </div>
              <div className="item">
                <div className="icon-box">
                  <ContactIcon kind="mail" />
                </div>
                <div className="item-content">
                  <dt>Email</dt>
                  <dd><a href="mailto:contact@snsbuilder.co.uk">contact@snsbuilder.co.uk</a></dd>
                </div>
              </div>
              <div className="item">
                <div className="icon-box">
                  <ContactIcon kind="hours" />
                </div>
                <div className="item-content">
                  <dt>Office hours</dt>
                  <dd>Mon–Fri, 08:00 – 17:30</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="contact-map">
        <iframe
          src="https://maps.google.com/maps?q=Marshall+House,+124+Middleton+Road,+Morden,+SM4+6RW,+England&t=&z=16&ie=UTF8&iwloc=&output=embed"
          title="S&S Builders — Marshall House, Suite 21/25, 124 Middleton Road, Morden SM4 6RW"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
