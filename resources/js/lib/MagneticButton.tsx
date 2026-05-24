import { useRef, useCallback } from 'react';

interface MagneticButtonProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  magnetic?: boolean;
  className?: string;
  children?: React.ReactNode;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function MagneticButton({
  as: Tag = 'button',
  children,
  magnetic = true,
  className = '',
  ...rest
}: MagneticButtonProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!magnetic) return;
      const el = ref.current as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    },
    [magnetic],
  );

  const onLeave = useCallback(() => {
    const el = ref.current as HTMLElement | null;
    if (!el) return;
    el.style.transform = '';
  }, []);

  return (
    <Tag
      ref={ref}
      data-magnetic={magnetic ? 'true' : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}
