/* ---------- WhyUs icons ---------- */
export type WhyIconKind = 'shield' | 'tag' | 'clock' | 'team' | 'diamond' | 'map';

interface WhyIconProps {
  kind: WhyIconKind;
}

export function WhyIcon({ kind }: WhyIconProps) {
  const stroke = 'currentColor';
  switch (kind) {
    case 'shield':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M11 1.5 19 4v6c0 5-3.5 8.5-8 10.5C6.5 18.5 3 15 3 10V4l8-2.5Z"
            stroke={stroke}
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'tag':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M11 2H3v8l9 9 8-8-9-9Z"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinejoin="miter"
          />
          <circle cx="7" cy="6" r="1.2" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'clock':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="9" stroke={stroke} strokeWidth="1.3" />
          <path
            d="M11 5v6l4 2.5"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'team':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="8" cy="8" r="3" stroke={stroke} strokeWidth="1.3" />
          <circle cx="16" cy="9" r="2.4" stroke={stroke} strokeWidth="1.3" />
          <path
            d="M2 19c.5-3 3-5 6-5s5.5 2 6 5"
            stroke={stroke}
            strokeWidth="1.3"
          />
          <path
            d="M14 19c.4-2 2-3.5 4-3.5s3 1 3.5 2.5"
            stroke={stroke}
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M11 1l9 7-9 13L2 8l9-7Z"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinejoin="miter"
          />
          <path d="M2 8h18M11 1v20" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'map':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M11 21s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12Z"
            stroke={stroke}
            strokeWidth="1.3"
          />
          <circle cx="11" cy="9" r="2.4" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    default:
      return null;
  }
}

/* ---------- Contact icons ---------- */
export type ContactIconKind = 'pin' | 'phone' | 'mail' | 'hours';

interface ContactIconProps {
  kind: ContactIconKind;
}

export function ContactIcon({ kind }: ContactIconProps) {
  const stroke = 'currentColor';
  switch (kind) {
    case 'pin':
      return (
        <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
          <path
            d="M11 21s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12Z"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <circle cx="11" cy="9" r="2.4" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
    case 'phone':
      return (
        <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
          <path
            d="M3 4a2 2 0 0 1 2-2h2l2 5-2.5 2c1.5 3 3.5 5 6.5 6.5l2-2.5 5 2v2a2 2 0 0 1-2 2A17 17 0 0 1 3 4Z"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case 'mail':
      return (
        <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
          <rect
            x="2"
            y="4"
            width="18"
            height="14"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <path d="M2 5l9 7 9-7" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
    case 'hours':
      return (
        <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="9" stroke={stroke} strokeWidth="1.6" />
          <path d="M11 5v6l4 2.5" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
    default:
      return null;
  }
}
