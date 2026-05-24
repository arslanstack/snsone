interface LogoProps {
  inverse?: boolean;
}

export default function Logo({ inverse = false }: LogoProps) {
  const fg = inverse ? 'var(--color-paper)' : 'var(--color-ink)';
  return (
    <a href="#top" className="nav-logo" aria-label="S&S Builders Trading Ltd home">
      <span className="mark" aria-hidden="true">S&amp;S</span>
      <span className="nav-logo-wordmark">
        <span className="name" style={{ color: fg }}>S&amp;S Builders</span>
        <span className="tag">TRADING · EST. 2018</span>
      </span>
    </a>
  );
}
