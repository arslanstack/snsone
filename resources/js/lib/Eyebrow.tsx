interface EyebrowProps {
  num?: string;
  children: React.ReactNode;
  light?: boolean;
  noRule?: boolean;
}

export default function Eyebrow({
  num,
  children,
  light = false,
  noRule = false,
}: EyebrowProps) {
  const cls = [
    'eyebrow',
    light ? 'is-light' : '',
    noRule ? 'no-rule' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={cls}>
      {num && <span style={{ color: 'var(--color-amber)' }}>{num}</span>}
      <span>{children}</span>
    </span>
  );
}
