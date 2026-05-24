import { useEffect } from 'react';
import { NAV_LINKS } from '@/components/Nav';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <div
      className={`menu-overlay${open ? ' is-open' : ''}`}
      aria-hidden={!open}
    >
      <nav>
        {NAV_LINKS.map((l) => (
          <a key={l.label} href={l.href} onClick={onClose}>
            <span>{l.label}</span>
            <span className="num">{l.num}</span>
          </a>
        ))}
        <a
          href="#contact"
          onClick={onClose}
          style={{ color: 'var(--color-amber)' }}
        >
          <span>Start a project</span>
          <span className="num">→</span>
        </a>
      </nav>
      <div className="menu-foot">
        <span>Marshall House, Morden SM4 6RW</span>
        <span className="mono">+44 (0)20 0000 0000</span>
      </div>
    </div>
  );
}
