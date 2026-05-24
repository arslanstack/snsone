import Logo from '@/lib/Logo';
import Arrow from '@/lib/Arrow';
import { useScrollY } from '@/lib/hooks';

const NAV_LINKS = [
  { num: '01', label: 'Work', href: '#work' },
  { num: '02', label: 'Services', href: '#services' },
  { num: '03', label: 'About', href: '#about' },
  { num: '04', label: 'Contact', href: '#contact' },
];

interface NavProps {
  onOpenMenu: () => void;
  menuOpen: boolean;
}

export default function Nav({ onOpenMenu, menuOpen }: NavProps) {
  const y = useScrollY();
  const scrolled = y > 60;

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <Logo inverse={!scrolled} />

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-cta">
          <a href="#contact" className="btn btn-primary">
            Start a Project <Arrow />
          </a>
          <button
            className={`nav-burger${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={onOpenMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export { NAV_LINKS };
