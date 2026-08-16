export default function Logo({ size = 56, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="mg-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD54F" />
          <stop offset="100%" stopColor="#00C853" />
        </linearGradient>
        <linearGradient id="mg-leaf" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00C853" />
          <stop offset="100%" stopColor="#69F0AE" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="54" stroke="url(#mg-ring)" strokeWidth="2.5" opacity="0.8" />
      <circle cx="60" cy="60" r="42" fill="#0A150F" stroke="#1B5E20" strokeWidth="1" />
      <path
        d="M41 73V45l19 17 19-17v28"
        stroke="#00C853"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 0 8px #00C853)" }}
      />
      <path d="M99 17c-9-8-23-9-32-3 9 9 22 12 32 3z" fill="url(#mg-leaf)" stroke="#0A150F" strokeWidth="1.2" />
    </svg>
  );
}