export default function Logo({ size = 56, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      style={{ filter: "drop-shadow(0 8px 24px rgba(22,163,74,0.4))" }}
    >
      <defs>
        <linearGradient id="lg-a" x1="0" y1="0" x2="96" y2="96">
          <stop offset="0" stopColor="#4ade80" />
          <stop offset="1" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="lg-b" x1="0" y1="0" x2="96" y2="96">
          <stop offset="0" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="88" height="88" rx="26" fill="url(#lg-a)" />
      <path
        d="M48 20c-11 9-15 19-15 27 0 10 6 17 15 25 9-8 15-15 15-25 0-8-4-18-15-27z"
        fill="#f7fce9"
      />
      <path
        d="M48 20c5 9 7 16 7 24 0 6-1.5 11-7 17-2-3-3.5-6-3.5-9.5 0-6 2-15 3.5-31.5z"
        fill="#84cc16"
        opacity="0.9"
      />
      <circle cx="48" cy="72" r="4.5" fill="url(#lg-b)" />
      <path d="M42 72.5c4-2 8-2 12 0" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}