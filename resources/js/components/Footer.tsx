import Logo from '@/lib/Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo inverse />
            <p>
              UK-registered private limited construction and trading company.
              Residential builds, commercial construction, fit-out and trading
              supply — delivered nationwide.
            </p>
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
              <li><a href="#">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h5>Visit / Call</h5>
            <ul>
              <li>
                <a href="https://maps.google.com/maps?q=Marshall+House,+124+Middleton+Road,+Morden,+SM4+6RW" target="_blank" rel="noopener noreferrer">
                  Marshall House, Suite 21/25,<br />124 Middleton Road,<br />Morden, SM4 6RW
                </a>
              </li>
              <li><a href="tel:+442000000000">+44 (0)20 0000 0000</a></li>
              <li><a href="mailto:contact@snsbuilder.co.uk">contact@snsbuilder.co.uk</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 S&amp;S Builders Trading Ltd · All rights reserved</div>
          <div className="reg">
            Companies House <span className="num">11236029</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
