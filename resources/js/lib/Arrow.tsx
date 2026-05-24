interface ArrowProps {
  size?: number;
}

export default function Arrow({ size = 14 }: ArrowProps) {
  return (
    <svg
      className="btn-icon"
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 7H13M13 7L8 2M13 7L8 12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}
